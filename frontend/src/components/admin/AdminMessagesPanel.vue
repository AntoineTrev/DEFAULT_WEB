<template>
    <Card class="admin-card">
        <template #title>
            <div class="admin-card__title">
                <span>{{ t('admin.messages.title') }}</span>
                <div class="admin-card__title-actions">
                    <Tag
                        v-if="unreadCount"
                        :value="t('admin.messages.unread', { count: unreadCount })"
                        severity="warn" />
                    <Button
                        icon="fa-solid fa-rotate"
                        severity="secondary"
                        text
                        rounded
                        :aria-label="t('admin.messages.refresh')"
                        :loading="loading"
                        @click="load" />
                </div>
            </div>
        </template>
        <template #content>
            <Message
                v-if="error"
                severity="error"
                :closable="false">
                {{ error }}
            </Message>
            <DataTable
                :value="messages"
                :loading="loading"
                data-key="id"
                paginator
                :rows="10"
                scrollable>
                <template #empty>
                    <div class="admin-empty">{{ t('admin.messages.empty') }}</div>
                </template>
                <Column
                    field="name"
                    :header="t('admin.messages.name')" />
                <Column
                    field="email"
                    :header="t('admin.messages.email')">
                    <template #body="{ data }">
                        <a :href="`mailto:${data.email}`">{{ data.email }}</a>
                    </template>
                </Column>
                <Column
                    field="message"
                    :header="t('admin.messages.message')"
                    class="admin-message-cell">
                    <template #body="{ data }">
                        <span
                            class="admin-message"
                            :title="data.message">
                            {{ data.message }}
                        </span>
                    </template>
                </Column>
                <Column
                    field="created"
                    :header="t('admin.messages.receivedAt')">
                    <template #body="{ data }">
                        {{ formatDate(data.created) }}
                    </template>
                </Column>
                <Column :header="t('admin.messages.status')">
                    <template #body="{ data }">
                        <Tag
                            :severity="data.read ? 'success' : 'warn'"
                            :value="data.read ? t('admin.messages.read') : t('admin.messages.unreadLabel')" />
                    </template>
                </Column>
                <Column :header="t('admin.actions')">
                    <template #body="{ data }">
                        <div class="admin-row-actions">
                            <Button
                                :label="data.read ? t('admin.messages.markUnread') : t('admin.messages.markRead')"
                                :icon="data.read ? 'fa-solid fa-envelope' : 'fa-solid fa-check'"
                                severity="secondary"
                                outlined
                                size="small"
                                @click="toggleRead(data)" />
                            <Button
                                icon="fa-solid fa-trash"
                                severity="danger"
                                text
                                rounded
                                :aria-label="t('admin.messages.delete', { name: data.name })"
                                @click="askDelete(data)" />
                        </div>
                    </template>
                </Column>
            </DataTable>

            <Dialog
                :visible="pendingDelete !== null"
                :header="t('admin.deleteConfirmTitle')"
                modal
                :draggable="false"
                @update:visible="pendingDelete = null">
                <p v-if="pendingDelete">
                    {{ t('admin.messages.deleteConfirm', { name: pendingDelete.name }) }}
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
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import Dialog from 'primevue/dialog'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import { deleteMessage, listMessages, setMessageRead } from '@/features/cms/services/cms.service'
import type { ContactMessage } from '@/features/cms/types'

const { t } = useI18n()

const messages = ref<ContactMessage[]>([])
const loading = ref(false)
const deleting = ref(false)
const error = ref('')
const pendingDelete = ref<ContactMessage | null>(null)
const unreadCount = computed(() => messages.value.filter(message => !message.read).length)

function formatDate(value: string): string {
    if (!value) return ''
    return new Date(value).toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' })
}

async function load() {
    loading.value = true
    error.value = ''
    try {
        messages.value = await listMessages()
    } catch {
        error.value = t('admin.messages.loadError')
    } finally {
        loading.value = false
    }
}

async function toggleRead(message: ContactMessage) {
    error.value = ''
    try {
        const updated = await setMessageRead(message.id, !message.read)
        messages.value = messages.value.map(item => (item.id === updated.id ? updated : item))
    } catch {
        error.value = t('admin.messages.updateError')
    }
}

function askDelete(message: ContactMessage) {
    pendingDelete.value = message
}

async function confirmDelete() {
    if (!pendingDelete.value) return
    deleting.value = true
    try {
        await deleteMessage(pendingDelete.value.id)
        messages.value = messages.value.filter(message => message.id !== pendingDelete.value?.id)
        pendingDelete.value = null
    } catch {
        error.value = t('admin.messages.deleteError')
    } finally {
        deleting.value = false
    }
}

onMounted(load)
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
.admin-card__title-actions {
    display: inline-flex;
    align-items: center;
    gap: var(--p-space-2);
}
.admin-empty {
    padding: var(--p-space-6);
    text-align: center;
    color: var(--p-text-muted-color);
}
.admin-message {
    display: inline-block;
    max-width: 28rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    vertical-align: middle;
}
.admin-row-actions {
    display: flex;
    align-items: center;
    gap: var(--p-space-2);
    flex-wrap: nowrap;
}
</style>
