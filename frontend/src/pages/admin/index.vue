<template>
    <main class="admin-page">
        <header class="admin-header">
            <div>
                <h1 class="admin-title">{{ t('admin.title') }}</h1>
                <p class="admin-subtitle">{{ t('admin.subtitle') }}</p>
            </div>
            <div class="admin-header__actions">
                <Button
                    :label="t('admin.viewSite')"
                    icon="fa-solid fa-arrow-up-right-from-square"
                    severity="secondary"
                    outlined
                    @click="router.push('/')" />
                <Button
                    :label="t('admin.refresh')"
                    icon="fa-solid fa-rotate"
                    :loading="refreshing"
                    @click="refreshActive" />
            </div>
        </header>

        <nav
            class="admin-tabs"
            :aria-label="t('admin.title')">
            <Button
                v-for="tab in tabs"
                :key="tab.value"
                :label="t(tab.labelKey)"
                :icon="tab.icon"
                :severity="activeTab === tab.value ? undefined : 'secondary'"
                :outlined="activeTab !== tab.value"
                :aria-pressed="activeTab === tab.value"
                @click="activeTab = tab.value" />
        </nav>

        <AdminMessagesPanel
            v-if="activeTab === 'messages'"
            ref="messagesPanel" />
        <AdminProfilePanel
            v-else-if="activeTab === 'profile'"
            ref="profilePanel" />
        <AdminContentPanel
            v-else
            ref="contentPanel" />
    </main>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'
import AdminContentPanel from '@/components/admin/AdminContentPanel.vue'
import AdminMessagesPanel from '@/components/admin/AdminMessagesPanel.vue'
import AdminProfilePanel from '@/components/admin/AdminProfilePanel.vue'

type TabValue = 'messages' | 'profile' | 'content'

interface Tab {
    value: TabValue
    labelKey: string
    icon: string
}

const { t } = useI18n()
const router = useRouter()

const tabs = computed<Tab[]>(() => [
    { value: 'messages', labelKey: 'admin.tabs.messages', icon: 'fa-solid fa-envelope' },
    { value: 'profile', labelKey: 'admin.tabs.profile', icon: 'fa-solid fa-user' },
    { value: 'content', labelKey: 'admin.tabs.content', icon: 'fa-solid fa-pen-to-square' },
])
const activeTab = ref<TabValue>('messages')
const refreshing = ref(false)

const messagesPanel = ref<InstanceType<typeof AdminMessagesPanel> | null>(null)
const profilePanel = ref<InstanceType<typeof AdminProfilePanel> | null>(null)
const contentPanel = ref<InstanceType<typeof AdminContentPanel> | null>(null)

async function refreshActive() {
    refreshing.value = true
    try {
        if (activeTab.value === 'messages') await messagesPanel.value?.load()
        else if (activeTab.value === 'profile') await profilePanel.value?.load()
        else await contentPanel.value?.load()
    } finally {
        refreshing.value = false
    }
}
</script>

<style scoped>
.admin-page {
    display: flex;
    flex-direction: column;
    gap: var(--p-space-5);
}
.admin-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: var(--p-space-4);
}
.admin-title {
    margin: 0 0 var(--p-space-1);
    font-size: 1.75rem;
}
.admin-subtitle {
    margin: 0;
    color: var(--p-text-muted-color);
}
.admin-header__actions,
.admin-tabs {
    display: flex;
    flex-wrap: wrap;
    gap: var(--p-space-2);
}
</style>
