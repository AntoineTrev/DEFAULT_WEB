<template>
    <Dialog
        :visible="visible"
        :header="dialogTitle"
        modal
        :draggable="false"
        class="content-editor"
        @update:visible="close">
        <form
            class="content-editor__form"
            @submit.prevent="save">
            <div
                v-for="field in config.fields"
                :key="field.key"
                class="content-editor__field">
                <label
                    :for="`field-${field.key}`"
                    class="content-editor__label">
                    {{ t(field.labelKey) }}
                    <span
                        v-if="field.required"
                        class="content-editor__required">
                        *
                    </span>
                </label>

                <Textarea
                    v-if="field.type === 'textarea' || field.type === 'lines'"
                    :id="`field-${field.key}`"
                    :model-value="stringValue(field.key)"
                    :rows="field.type === 'lines' ? 4 : 3"
                    auto-resize
                    class="w-full"
                    @update:model-value="setValue(field.key, $event)" />
                <InputNumber
                    v-else-if="field.type === 'number'"
                    :input-id="`field-${field.key}`"
                    :model-value="numberValue(field.key)"
                    :min="field.min"
                    :max="field.max"
                    show-buttons
                    class="w-full"
                    @update:model-value="setValue(field.key, $event)" />
                <Checkbox
                    v-else-if="field.type === 'checkbox'"
                    :input-id="`field-${field.key}`"
                    :model-value="booleanValue(field.key)"
                    binary
                    @update:model-value="setValue(field.key, $event)" />
                <InputText
                    v-else
                    :id="`field-${field.key}`"
                    :model-value="stringValue(field.key)"
                    :placeholder="field.placeholder"
                    class="w-full"
                    @update:model-value="setValue(field.key, $event)" />
            </div>

            <Message
                v-if="error"
                severity="error"
                :closable="false">
                {{ error }}
            </Message>

            <div class="content-editor__actions">
                <Button
                    type="button"
                    :label="t('common.cancel')"
                    severity="secondary"
                    outlined
                    @click="close" />
                <Button
                    type="submit"
                    :label="t('common.save')"
                    icon="fa-solid fa-check"
                    :loading="saving" />
            </div>
        </form>
    </Dialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'
import Dialog from 'primevue/dialog'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Textarea from 'primevue/textarea'
import { CONTENT_CONFIG } from '../config'
import { createContent, updateContent } from '../services/cms.service'
import type { ContentCollection, ContentRecord } from '../types'
import { formatLines, formatTags, parseLines, parseTags } from '../utils/content'

const { t } = useI18n()

const props = defineProps<{
    visible: boolean
    collection: ContentCollection
    record: ContentRecord | null
}>()

const emit = defineEmits<{
    'update:visible': [value: boolean]
    saved: []
}>()

const config = computed(() => CONTENT_CONFIG[props.collection])
const dialogTitle = computed(() =>
    t(props.record ? 'admin.content.editTitle' : 'admin.content.addTitle', {
        item: t(config.value.singularKey),
    }),
)

const form = ref<Record<string, unknown>>({})
const error = ref('')
const saving = ref(false)

function resetForm() {
    const data: Record<string, unknown> = {}
    for (const field of config.value.fields) {
        const raw = props.record ? (props.record as unknown as Record<string, unknown>)[field.key] : undefined
        if (field.type === 'lines') data[field.key] = formatLines(raw as string[] | null)
        else if (field.type === 'tags') data[field.key] = formatTags(raw as string[] | null)
        else if (field.type === 'number')
            data[field.key] = typeof raw === 'number' ? raw : field.key === 'level' ? 50 : 0
        else if (field.type === 'checkbox') data[field.key] = raw ?? true
        else data[field.key] = raw ?? ''
    }
    form.value = data
    error.value = ''
}

watch(
    () => [props.visible, props.record, props.collection] as const,
    () => {
        if (props.visible) resetForm()
    },
    { immediate: true },
)

function stringValue(key: string): string {
    const value = form.value[key]
    return typeof value === 'string' ? value : value == null ? '' : String(value)
}
function numberValue(key: string): number {
    const value = form.value[key]
    return typeof value === 'number' && !Number.isNaN(value) ? value : 0
}
function booleanValue(key: string): boolean {
    return Boolean(form.value[key])
}
function setValue(key: string, value: string | number | boolean | null | undefined) {
    form.value = { ...form.value, [key]: value ?? '' }
}

async function save() {
    error.value = ''
    for (const field of config.value.fields) {
        if (field.required && !stringValue(field.key).trim()) {
            error.value = t('admin.content.required', { field: t(field.labelKey) })
            return
        }
    }

    const payload: Record<string, unknown> = {}
    for (const field of config.value.fields) {
        if (field.type === 'lines') payload[field.key] = parseLines(stringValue(field.key))
        else if (field.type === 'tags') payload[field.key] = parseTags(stringValue(field.key))
        else if (field.type === 'number') payload[field.key] = Math.max(field.min ?? 0, numberValue(field.key))
        else if (field.type === 'checkbox') payload[field.key] = booleanValue(field.key)
        else payload[field.key] = stringValue(field.key).trim()
    }

    saving.value = true
    try {
        if (props.record) {
            await updateContent(props.collection, props.record.id, payload)
        } else {
            await createContent(props.collection, payload)
        }
        emit('saved')
        emit('update:visible', false)
    } catch {
        error.value = t('admin.content.saveError')
    } finally {
        saving.value = false
    }
}

function close() {
    emit('update:visible', false)
}
</script>

<style scoped>
.content-editor__form {
    display: flex;
    flex-direction: column;
    gap: var(--p-space-4);
}
.content-editor__field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
}
.content-editor__label {
    font-size: 0.85rem;
    font-weight: 600;
}
.content-editor__required {
    color: var(--p-red-500);
}
.content-editor__actions {
    display: flex;
    justify-content: flex-end;
    gap: var(--p-space-2);
    margin-top: var(--p-space-2);
}
</style>
