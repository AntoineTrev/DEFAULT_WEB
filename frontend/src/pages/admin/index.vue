<template>
    <main class="admin-page">
        <header class="admin-header">
            <div>
                <h1 class="admin-title">Administration</h1>
                <p class="admin-subtitle">Gérez le contenu du portfolio, le profil public et les messages reçus.</p>
            </div>
            <div class="admin-header__actions">
                <Button
                    label="Voir le site"
                    icon="pi pi-external-link"
                    severity="secondary"
                    outlined
                    @click="router.push('/')" />
                <Button
                    label="Actualiser"
                    icon="pi pi-refresh"
                    :loading="loading"
                    @click="loadAll" />
            </div>
        </header>

        <Message
            v-if="globalError"
            severity="error"
            :closable="false">
            {{ globalError }}
        </Message>

        <nav
            class="admin-tabs"
            aria-label="Sections de l'administration">
            <Button
                v-for="tab in TABS"
                :key="tab.value"
                :label="tab.label"
                :icon="tab.icon"
                :severity="activeTab === tab.value ? undefined : 'secondary'"
                :outlined="activeTab !== tab.value"
                :aria-pressed="activeTab === tab.value"
                @click="activeTab = tab.value" />
        </nav>

        <!-- Messages -->
        <Card
            v-if="activeTab === 'messages'"
            class="admin-card">
            <template #title>
                <div class="admin-card__title">
                    <span>Messages reçus</span>
                    <Tag
                        v-if="unreadCount"
                        :value="`${unreadCount} non lu${unreadCount > 1 ? 's' : ''}`"
                        severity="warn" />
                </div>
            </template>
            <template #content>
                <Message
                    v-if="messagesError"
                    severity="error"
                    :closable="false">
                    {{ messagesError }}
                </Message>
                <DataTable
                    :value="messages"
                    :loading="messagesLoading"
                    data-key="id"
                    paginator
                    :rows="10"
                    scrollable>
                    <template #empty>
                        <div class="admin-empty">Aucun message pour le moment.</div>
                    </template>
                    <Column
                        field="name"
                        header="Nom" />
                    <Column
                        field="email"
                        header="Email">
                        <template #body="{ data }">
                            <a :href="`mailto:${data.email}`">{{ data.email }}</a>
                        </template>
                    </Column>
                    <Column
                        field="message"
                        header="Message"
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
                        header="Reçu le">
                        <template #body="{ data }">
                            {{ formatDate(data.created) }}
                        </template>
                    </Column>
                    <Column header="État">
                        <template #body="{ data }">
                            <Tag
                                :severity="data.read ? 'success' : 'warn'"
                                :value="data.read ? 'Lu' : 'Non lu'" />
                        </template>
                    </Column>
                    <Column header="Actions">
                        <template #body="{ data }">
                            <div class="admin-row-actions">
                                <Button
                                    :label="data.read ? 'Marquer non lu' : 'Marquer lu'"
                                    :icon="data.read ? 'pi pi-envelope' : 'pi pi-check'"
                                    severity="secondary"
                                    outlined
                                    size="small"
                                    @click="toggleRead(data)" />
                                <Button
                                    icon="pi pi-trash"
                                    severity="danger"
                                    text
                                    rounded
                                    :aria-label="`Supprimer le message de ${data.name}`"
                                    @click="askDeleteMessage(data)" />
                            </div>
                        </template>
                    </Column>
                </DataTable>
            </template>
        </Card>

        <!-- Profile -->
        <Card
            v-else-if="activeTab === 'profile'"
            class="admin-card">
            <template #title>Profil public</template>
            <template #content>
                <form
                    class="admin-form"
                    @submit.prevent="saveProfileForm">
                    <div class="admin-photo">
                        <Avatar
                            :image="photoPreview"
                            :label="photoPreview ? undefined : initials(profileForm.displayName)"
                            shape="circle"
                            size="xlarge"
                            class="admin-photo__avatar" />
                        <div class="admin-photo__actions">
                            <label
                                class="admin-photo__upload"
                                :class="{ 'admin-photo__upload--disabled': !profileForm.id || uploading }">
                                <Button
                                    type="button"
                                    label="Changer la photo"
                                    icon="pi pi-upload"
                                    severity="secondary"
                                    outlined
                                    as="span" />
                                <input
                                    type="file"
                                    accept="image/jpeg,image/png,image/webp,image/gif"
                                    :disabled="!profileForm.id || uploading"
                                    @change="onPhotoSelected" />
                            </label>
                            <small class="admin-hint">
                                JPG, PNG, WEBP ou GIF, 5 Mo maximum.
                                <template v-if="!profileForm.id">Enregistrez d'abord le profil.</template>
                            </small>
                        </div>
                    </div>

                    <div class="admin-form__grid">
                        <div class="admin-field">
                            <label for="profile-greeting">Salutation</label>
                            <InputText
                                id="profile-greeting"
                                v-model="profileForm.greeting" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-name">Nom affiché</label>
                            <InputText
                                id="profile-name"
                                v-model="profileForm.displayName"
                                required />
                        </div>
                        <div class="admin-field admin-field--wide">
                            <label for="profile-tagline">Accroche</label>
                            <InputText
                                id="profile-tagline"
                                v-model="profileForm.tagline" />
                        </div>
                        <div class="admin-field admin-field--wide">
                            <label for="profile-bio">Biographie</label>
                            <Textarea
                                id="profile-bio"
                                v-model="profileForm.bio"
                                rows="4"
                                auto-resize />
                        </div>
                        <div class="admin-field">
                            <label for="profile-email">Email public</label>
                            <InputText
                                id="profile-email"
                                v-model="profileForm.email"
                                type="email" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-location">Localisation</label>
                            <InputText
                                id="profile-location"
                                v-model="profileForm.location" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-availability">Disponibilité</label>
                            <InputText
                                id="profile-availability"
                                v-model="profileForm.availability" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-cv">Lien du CV</label>
                            <InputText
                                id="profile-cv"
                                v-model="profileForm.cvUrl"
                                placeholder="https://…" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-github">GitHub</label>
                            <InputText
                                id="profile-github"
                                v-model="profileForm.github"
                                placeholder="https://…" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-linkedin">LinkedIn</label>
                            <InputText
                                id="profile-linkedin"
                                v-model="profileForm.linkedin"
                                placeholder="https://…" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-twitter">Twitter / X</label>
                            <InputText
                                id="profile-twitter"
                                v-model="profileForm.twitter"
                                placeholder="https://…" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-photo-url">Photo par URL</label>
                            <InputText
                                id="profile-photo-url"
                                v-model="profileForm.photoUrl"
                                placeholder="https://…" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-years">Années d'expérience</label>
                            <InputNumber
                                input-id="profile-years"
                                v-model="profileForm.yearsExperience"
                                :min="0"
                                :max="100" />
                        </div>
                        <div class="admin-field">
                            <label for="profile-projects">Projets réalisés</label>
                            <InputNumber
                                input-id="profile-projects"
                                v-model="profileForm.projectsCount"
                                :min="0"
                                :max="100000" />
                        </div>
                    </div>

                    <Message
                        v-if="profileMessage"
                        :severity="profileMessage.severity"
                        :closable="false">
                        {{ profileMessage.text }}
                    </Message>

                    <div class="admin-form__actions">
                        <Button
                            type="submit"
                            label="Enregistrer le profil"
                            icon="pi pi-check"
                            :loading="savingProfile" />
                    </div>
                </form>
            </template>
        </Card>

        <!-- Content collections -->
        <Card
            v-else
            class="admin-card">
            <template #title>
                <div class="admin-card__title">
                    <span>{{ activeConfig.label }}</span>
                    <Button
                        :label="`Ajouter une ${activeConfig.singular}`"
                        icon="pi pi-plus"
                        size="small"
                        @click="openEditor(null)" />
                </div>
            </template>
            <template #content>
                <p class="admin-hint">{{ activeConfig.hint }}</p>
                <div class="admin-subtabs">
                    <Button
                        v-for="tab in contentTabs"
                        :key="tab.value"
                        :label="tab.label"
                        :severity="activeContent === tab.value ? undefined : 'secondary'"
                        :outlined="activeContent !== tab.value"
                        size="small"
                        @click="activeContent = tab.value" />
                </div>

                <Message
                    v-if="contentError"
                    severity="error"
                    :closable="false">
                    {{ contentError }}
                </Message>

                <DataTable
                    :value="contentRecords[activeContent]"
                    :loading="contentLoading"
                    data-key="id"
                    scrollable>
                    <template #empty>
                        <div class="admin-empty">Aucune entrée. Ajoutez-en une pour l'afficher sur le site.</div>
                    </template>
                    <Column
                        :field="activeConfig.primary"
                        :header="activeConfig.label" />
                    <Column
                        field="sort"
                        header="Ordre"
                        style="width: 6rem" />
                    <Column
                        header="Visible"
                        style="width: 7rem">
                        <template #body="{ data }">
                            <Tag
                                :severity="data.visible ? 'success' : 'secondary'"
                                :value="data.visible ? 'Oui' : 'Non'" />
                        </template>
                    </Column>
                    <Column
                        header="Actions"
                        style="width: 8rem">
                        <template #body="{ data }">
                            <div class="admin-row-actions">
                                <Button
                                    icon="pi pi-pencil"
                                    severity="secondary"
                                    text
                                    rounded
                                    :aria-label="`Modifier ${data[activeConfig.primary]}`"
                                    @click="openEditor(data)" />
                                <Button
                                    icon="pi pi-trash"
                                    severity="danger"
                                    text
                                    rounded
                                    :aria-label="`Supprimer ${data[activeConfig.primary]}`"
                                    @click="askDeleteContent(data)" />
                            </div>
                        </template>
                    </Column>
                </DataTable>
            </template>
        </Card>

        <ContentEditorDialog
            v-model:visible="editorVisible"
            :collection="editorCollection"
            :record="editorRecord"
            @saved="onContentSaved" />

        <Dialog
            :visible="deleteTarget !== null"
            header="Confirmer la suppression"
            modal
            :draggable="false"
            @update:visible="deleteTarget = null">
            <p v-if="deleteTarget">Supprimer « {{ deleteTarget.label }} » ? Cette action est définitive.</p>
            <template #footer>
                <Button
                    label="Annuler"
                    severity="secondary"
                    outlined
                    @click="deleteTarget = null" />
                <Button
                    label="Supprimer"
                    icon="pi pi-trash"
                    severity="danger"
                    :loading="deleting"
                    @click="confirmDelete" />
            </template>
        </Dialog>
    </main>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useQueryCache } from '@pinia/colada'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Column from 'primevue/column'
import DataTable from 'primevue/datatable'
import Dialog from 'primevue/dialog'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Tag from 'primevue/tag'
import Textarea from 'primevue/textarea'
import ContentEditorDialog from '@/features/cms/components/ContentEditorDialog.vue'
import { CONTENT_COLLECTIONS, CONTENT_CONFIG } from '@/features/cms/config'
import { DEFAULT_PROFILE } from '@/features/cms/defaults'
import {
    deleteContent,
    deleteMessage,
    getProfile,
    listEducation,
    listExperiences,
    listMessages,
    listSkills,
    listTechnologies,
    profilePhotoUrl,
    saveProfile,
    setMessageRead,
    uploadProfilePhoto,
} from '@/features/cms/services/cms.service'
import type { ContactMessage, ContentCollection, ContentRecord, Profile } from '@/features/cms/types'
import { initials } from '@/features/cms/utils/content'

type TabValue = 'messages' | 'profile' | 'content'
type MessageSeverity = 'success' | 'error' | 'warn'

interface Tab {
    value: TabValue
    label: string
    icon: string
}

interface DeleteTarget {
    kind: 'content' | 'message'
    id: string
    collection?: ContentCollection
    label: string
}

const TABS: Tab[] = [
    { value: 'messages', label: 'Messages', icon: 'pi pi-envelope' },
    { value: 'profile', label: 'Profil', icon: 'pi pi-user' },
    { value: 'content', label: 'Contenu', icon: 'pi pi-file-edit' },
]

const router = useRouter()
const queryCache = useQueryCache()

const activeTab = ref<TabValue>('messages')
const activeContent = ref<ContentCollection>('skills')
const activeConfig = computed(() => CONTENT_CONFIG[activeContent.value])
const contentTabs = computed(() => CONTENT_COLLECTIONS.map(value => ({ value, label: CONTENT_CONFIG[value].label })))

const loading = ref(false)
const globalError = ref('')

const messages = ref<ContactMessage[]>([])
const messagesLoading = ref(false)
const messagesError = ref('')
const unreadCount = computed(() => messages.value.filter(message => !message.read).length)

const contentRecords = ref<Record<ContentCollection, ContentRecord[]>>({
    technologies: [],
    skills: [],
    experiences: [],
    education: [],
})
const contentLoading = ref(false)
const contentError = ref('')

const profileForm = ref<Profile>({ ...DEFAULT_PROFILE })
const savingProfile = ref(false)
const uploading = ref(false)
const profileMessage = ref<{ severity: MessageSeverity; text: string } | null>(null)
const photoPreview = computed(() => profilePhotoUrl(profileForm.value))

const editorVisible = ref(false)
const editorCollection = ref<ContentCollection>('skills')
const editorRecord = ref<ContentRecord | null>(null)
const deleteTarget = ref<DeleteTarget | null>(null)
const deleting = ref(false)

function formatDate(value: string): string {
    if (!value) return ''
    return new Date(value).toLocaleString('fr-FR', {
        dateStyle: 'short',
        timeStyle: 'short',
    })
}

async function loadMessages() {
    messagesLoading.value = true
    messagesError.value = ''
    try {
        messages.value = await listMessages()
    } catch {
        messagesError.value = 'Impossible de charger les messages.'
    } finally {
        messagesLoading.value = false
    }
}

async function loadContent() {
    contentLoading.value = true
    contentError.value = ''
    try {
        const [technologies, skills, experiences, education] = await Promise.all([
            listTechnologies(false),
            listSkills(false),
            listExperiences(false),
            listEducation(false),
        ])
        contentRecords.value = { technologies, skills, experiences, education }
    } catch {
        contentError.value = 'Impossible de charger le contenu.'
    } finally {
        contentLoading.value = false
    }
}

async function loadProfile() {
    try {
        const profile = await getProfile()
        profileForm.value = { ...profile }
    } catch {
        profileForm.value = { ...DEFAULT_PROFILE }
        profileMessage.value = { severity: 'error', text: 'Impossible de charger le profil.' }
    }
}

async function loadAll() {
    loading.value = true
    globalError.value = ''
    try {
        await Promise.all([loadMessages(), loadContent(), loadProfile()])
    } finally {
        loading.value = false
    }
}

function openEditor(record: ContentRecord | null) {
    editorCollection.value = activeContent.value
    editorRecord.value = record
    editorVisible.value = true
}

async function onContentSaved() {
    await loadContent()
    await queryCache.invalidateQueries({ key: ['cms'] })
}

function askDeleteContent(record: ContentRecord) {
    deleteTarget.value = {
        kind: 'content',
        id: record.id,
        collection: activeContent.value,
        label: String((record as unknown as Record<string, unknown>)[activeConfig.value.primary] ?? record.id),
    }
}

function askDeleteMessage(message: ContactMessage) {
    deleteTarget.value = {
        kind: 'message',
        id: message.id,
        label: `${message.name} (${message.email})`,
    }
}

async function confirmDelete() {
    const target = deleteTarget.value
    if (!target) return
    deleting.value = true
    try {
        if (target.kind === 'message') {
            await deleteMessage(target.id)
            messages.value = messages.value.filter(message => message.id !== target.id)
        } else if (target.collection) {
            await deleteContent(target.collection, target.id)
            await onContentSaved()
        }
        deleteTarget.value = null
    } catch {
        globalError.value = 'La suppression a échoué.'
    } finally {
        deleting.value = false
    }
}

async function toggleRead(message: ContactMessage) {
    messagesError.value = ''
    try {
        const updated = await setMessageRead(message.id, !message.read)
        messages.value = messages.value.map(item => (item.id === updated.id ? updated : item))
    } catch {
        messagesError.value = "Impossible de mettre à jour l'état du message."
    }
}

async function saveProfileForm() {
    profileMessage.value = null
    if (!profileForm.value.displayName.trim()) {
        profileMessage.value = { severity: 'error', text: 'Le nom affiché est requis.' }
        return
    }
    savingProfile.value = true
    try {
        profileForm.value = await saveProfile(profileForm.value)
        profileMessage.value = { severity: 'success', text: 'Profil enregistré.' }
        await queryCache.invalidateQueries({ key: ['cms'] })
    } catch {
        profileMessage.value = { severity: 'error', text: "L'enregistrement du profil a échoué." }
    } finally {
        savingProfile.value = false
    }
}

async function onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file || !profileForm.value.id) return
    profileMessage.value = null
    uploading.value = true
    try {
        profileForm.value = await uploadProfilePhoto(profileForm.value.id, file)
        profileMessage.value = { severity: 'success', text: 'Photo mise à jour.' }
        await queryCache.invalidateQueries({ key: ['cms'] })
    } catch {
        profileMessage.value = { severity: 'error', text: "L'envoi de la photo a échoué." }
    } finally {
        uploading.value = false
    }
}

onMounted(loadAll)
</script>

<style scoped>
.admin-page {
    display: flex;
    flex-direction: column;
    gap: 1.25rem;
}
.admin-header {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 1rem;
}
.admin-title {
    margin: 0 0 0.25rem;
    font-size: 1.75rem;
}
.admin-subtitle {
    margin: 0;
    color: var(--p-text-muted-color);
}
.admin-header__actions,
.admin-tabs,
.admin-subtabs,
.admin-row-actions,
.admin-form__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
}
.admin-card__title {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
}
.admin-card__title > span {
    font-size: 1.15rem;
    font-weight: 600;
}
.admin-empty {
    padding: 1.5rem;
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
    align-items: center;
    flex-wrap: nowrap;
}
.admin-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
}
.admin-form__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1rem;
}
.admin-field {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
}
.admin-field--wide {
    grid-column: 1 / -1;
}
.admin-field label {
    font-size: 0.85rem;
    font-weight: 600;
}
.admin-photo {
    display: flex;
    align-items: center;
    gap: 1rem;
}
.admin-photo__avatar {
    width: 5rem;
    height: 5rem;
}
.admin-photo__actions {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
}
.admin-photo__upload {
    display: inline-flex;
    cursor: pointer;
}
.admin-photo__upload input {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
}
.admin-photo__upload--disabled {
    cursor: not-allowed;
    opacity: 0.6;
}
.admin-hint {
    color: var(--p-text-muted-color);
    font-size: 0.85rem;
}
@media (max-width: 640px) {
    .admin-form__grid {
        grid-template-columns: 1fr;
    }
    .admin-photo {
        flex-direction: column;
        align-items: flex-start;
    }
}
</style>
