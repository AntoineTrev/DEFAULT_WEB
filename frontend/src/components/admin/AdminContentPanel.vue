<template>
    <Card class="admin-card">
        <template #title>
            <div class="admin-card__title">
                <span>{{ t(activeConfig.labelKey) }}</span>
                <Button
                    :label="t('admin.content.add', { item: t(activeConfig.singularKey) })"
                    icon="fa-solid fa-plus"
                    size="small"
                    @click="openEditor(null)" />
            </div>
        </template>
        <template #content>
            <p class="admin-hint">{{ t(activeConfig.hintKey) }}</p>
            <div class="admin-subtabs">
                <Button
                    v-for="tab in contentTabs"
                    :key="tab.value"
                    :label="t(tab.labelKey)"
                    :severity="activeCollection === tab.value ? undefined : 'secondary'"
                    :outlined="activeCollection !== tab.value"
                    size="small"
                    @click="activeCollection = tab.value" />
            </div>

            <Message
                v-if="error"
                severity="error"
                :closable="false">
                {{ error }}
            </Message>

            <DataTable
                :value="rows"
                :loading="isLoading"
                data-key="id"
                scrollable>
                <template #empty>
                    <div class="admin-empty">{{ t('admin.content.empty') }}</div>
                </template>
                <Column
                    :field="activeConfig.primary"
                    :header="t(activeConfig.labelKey)" />
                <Column
                    field="sort"
                    :header="t('admin.fields.sort')"
                    style="width: 6rem" />
                <Column
                    :header="t('admin.fields.visible')"
                    style="width: 7rem">
                    <template #body="{ data }">
                        <Tag
                            :severity="data.visible ? 'success' : 'secondary'"
                            :value="data.visible ? t('common.yes') : t('common.no')" />
                    </template>
                </Column>
                <Column
                    :header="t('admin.actions')"
                    style="width: 8rem">
                    <template #body="{ data }">
                        <div class="admin-row-actions">
                            <Button
                                icon="fa-solid fa-pen"
                                severity="secondary"
                                text
                                rounded
                                :aria-label="t('admin.content.edit', { name: String(data[activeConfig.primary]) })"
                                @click="openEditor(data as unknown as ContentRecord)" />
                            <Button
                                icon="fa-solid fa-trash"
                                severity="danger"
                                text
                                rounded
                                :aria-label="t('admin.content.delete', { name: String(data[activeConfig.primary]) })"
                                @click="askDelete(data as unknown as ContentRecord)" />
                        </div>
                    </template>
                </Column>
            </DataTable>

            <ContentEditorDialog
                v-model:visible="editorVisible"
                :collection="editorCollection"
                :record="editorRecord"
                @saved="onSaved" />

            <Dialog
                :visible="pendingDelete !== null"
                :header="t('admin.deleteConfirmTitle')"
                modal
                :draggable="false"
                @update:visible="pendingDelete = null">
                <p v-if="pendingDelete">
                    {{ t('admin.deleteConfirmBody', { name: pendingDelete.label }) }}
                </p>
                <template #footer>
                    <Button
                        :label="t('common.cancel')"
                        severity="secondary"
                        outlined
                        @click="pendingDelete = null" />
                    <Button
                        :label="t('common.delete')"
                        icon="fa-solid fa-trash"
                        severity="danger"
                        :loading="deleting"
                        @click="confirmDelete" />
                </template>
            </Dialog>
        </template>
    </Card>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQueryCache } from '@pinia/colada'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import Dialog from 'primevue/dialog'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import ContentEditorDialog from '@/features/cms/components/ContentEditorDialog.vue'
import { CONTENT_COLLECTIONS, CONTENT_CONFIG } from '@/features/cms/config'
import { deleteContent } from '@/features/cms/services/cms.service'
import type { ContentCollection, ContentRecord } from '@/features/cms/types'
import Education from '@/schema/Education'
import Experience from '@/schema/Experience'
import Skill from '@/schema/Skill'
import Technology from '@/schema/Technology'
import useStore from '@/stores/useStore'

const { t } = useI18n()
const queryCache = useQueryCache()
const activeCollection = ref<ContentCollection>('skills')
const activeConfig = computed(() => CONTENT_CONFIG[activeCollection.value])
const contentTabs = computed(() =>
    CONTENT_COLLECTIONS.map(value => ({ value, labelKey: CONTENT_CONFIG[value].labelKey })),
)

const page = ref(1)
const perPage = ref(100)
const sortField = ref('sort')
const sortOrder = ref(1)
const filters = ref('')

const techStore = useStore(Technology).read({ page, perPage, sortField, sortOrder, filters })
const skillStore = useStore(Skill).read({ page, perPage, sortField, sortOrder, filters })
const expStore = useStore(Experience).read({ page, perPage, sortField, sortOrder, filters })
const eduStore = useStore(Education).read({ page, perPage, sortField, sortOrder, filters })

const stores = { technologies: techStore, skills: skillStore, experiences: expStore, education: eduStore } as const
const activeStore = computed(() => stores[activeCollection.value])
const rows = computed(() => (activeStore.value.data.value ?? []) as unknown[])
const isLoading = computed(() => activeStore.value.isLoading.value || activeStore.value.isPending.value)
const error = ref('')

const editorVisible = ref(false)
const editorCollection = ref<ContentCollection>('skills')
const editorRecord = ref<ContentRecord | null>(null)
const deleting = ref(false)
const pendingDelete = ref<{ id: string; label: string; collection: ContentCollection } | null>(null)

function openEditor(record: ContentRecord | null) {
    editorCollection.value = activeCollection.value
    editorRecord.value = record
    editorVisible.value = true
}

async function onSaved() {
    await activeStore.value.refetch()
    await queryCache.invalidateQueries({ key: ['cms'] })
}

function askDelete(record: ContentRecord) {
    pendingDelete.value = {
        id: record.id,
        collection: activeCollection.value,
        label: String((record as unknown as Record<string, unknown>)[activeConfig.value.primary] ?? record.id),
    }
}

async function confirmDelete() {
    if (!pendingDelete.value) return
    deleting.value = true
    error.value = ''
    try {
        await deleteContent(pendingDelete.value.collection, pendingDelete.value.id)
        const store = stores[pendingDelete.value.collection]
        pendingDelete.value = null
        await store.refetch()
        await queryCache.invalidateQueries({ key: ['cms'] })
    } catch {
        error.value = t('admin.content.deleteError')
    } finally {
        deleting.value = false
    }
}

async function load() {
    await Promise.all([techStore.refetch(), skillStore.refetch(), expStore.refetch(), eduStore.refetch()])
}

defineExpose({ load })
</script>

<style scoped>
.admin-card__title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--p-space-3);
}
.admin-card__title > span {
    font-size: 1.15rem;
    font-weight: 600;
}
.admin-empty {
    padding: var(--p-space-6);
    text-align: center;
    color: var(--p-text-muted-color);
}
.admin-subtabs,
.admin-row-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--p-space-2);
}
.admin-row-actions {
    align-items: center;
    flex-wrap: nowrap;
}
.admin-hint {
    color: var(--p-text-muted-color);
    font-size: 0.85rem;
    margin: 0 0 var(--p-space-3);
}
</style>
