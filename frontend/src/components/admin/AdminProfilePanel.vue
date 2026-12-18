<template>
    <Card class="admin-card">
        <template #title>{{ t('admin.profile.title') }}</template>
        <template #content>
            <form
                class="admin-form"
                @submit.prevent="save">
                <div class="admin-photo">
                    <Avatar
                        :image="photoPreview"
                        :label="photoPreview ? undefined : initials(form.displayName)"
                        shape="circle"
                        size="xlarge"
                        class="admin-photo__avatar" />
                    <div class="admin-photo__actions">
                        <label
                            class="admin-photo__upload"
                            :class="{ 'admin-photo__upload--disabled': !form.id || uploading }">
                            <Button
                                type="button"
                                :label="t('admin.profile.photoUpload')"
                                icon="fa-solid fa-upload"
                                severity="secondary"
                                outlined
                                as="span" />
                            <input
                                type="file"
                                accept="image/jpeg,image/png,image/webp,image/gif"
                                :disabled="!form.id || uploading"
                                @change="onPhotoSelected" />
                        </label>
                        <small class="admin-hint">
                            {{ t('admin.profile.photoHint') }}
                            <template v-if="!form.id">{{ t('admin.profile.photoNeedSave') }}</template>
                        </small>
                    </div>
                </div>

                <div class="admin-form__grid">
                    <div class="admin-field">
                        <label for="profile-greeting">{{ t('admin.profile.greeting') }}</label>
                        <InputText
                            id="profile-greeting"
                            v-model="form.greeting" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-name">{{ t('admin.profile.displayName') }}</label>
                        <InputText
                            id="profile-name"
                            v-model="form.displayName"
                            required />
                    </div>
                    <div class="admin-field admin-field--wide">
                        <label for="profile-tagline">{{ t('admin.profile.tagline') }}</label>
                        <InputText
                            id="profile-tagline"
                            v-model="form.tagline" />
                    </div>
                    <div class="admin-field admin-field--wide">
                        <label for="profile-bio">{{ t('admin.profile.bio') }}</label>
                        <Textarea
                            id="profile-bio"
                            v-model="form.bio"
                            rows="4"
                            auto-resize />
                    </div>
                    <div class="admin-field">
                        <label for="profile-email">{{ t('admin.profile.email') }}</label>
                        <InputText
                            id="profile-email"
                            v-model="form.email"
                            type="email" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-location">{{ t('admin.profile.location') }}</label>
                        <InputText
                            id="profile-location"
                            v-model="form.location" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-availability">{{ t('admin.profile.availability') }}</label>
                        <InputText
                            id="profile-availability"
                            v-model="form.availability" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-cv">{{ t('admin.profile.cvUrl') }}</label>
                        <InputText
                            id="profile-cv"
                            v-model="form.cvUrl"
                            placeholder="https://…" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-github">{{ t('admin.profile.github') }}</label>
                        <InputText
                            id="profile-github"
                            v-model="form.github"
                            placeholder="https://…" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-linkedin">{{ t('admin.profile.linkedin') }}</label>
                        <InputText
                            id="profile-linkedin"
                            v-model="form.linkedin"
                            placeholder="https://…" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-twitter">{{ t('admin.profile.twitter') }}</label>
                        <InputText
                            id="profile-twitter"
                            v-model="form.twitter"
                            placeholder="https://…" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-photo-url">{{ t('admin.profile.photoUrl') }}</label>
                        <InputText
                            id="profile-photo-url"
                            v-model="form.photoUrl"
                            placeholder="https://…" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-years">{{ t('admin.profile.yearsExperience') }}</label>
                        <InputNumber
                            input-id="profile-years"
                            v-model="form.yearsExperience"
                            :min="0"
                            :max="100" />
                    </div>
                    <div class="admin-field">
                        <label for="profile-projects">{{ t('admin.profile.projectsCount') }}</label>
                        <InputNumber
                            input-id="profile-projects"
                            v-model="form.projectsCount"
                            :min="0"
                            :max="100000" />
                    </div>
                </div>

                <Message
                    v-if="message"
                    :severity="message.severity"
                    :closable="false">
                    {{ message.text }}
                </Message>

                <div class="admin-form__actions">
                    <Button
                        type="submit"
                        :label="t('admin.profile.save')"
                        icon="fa-solid fa-check"
                        :loading="saving" />
                </div>
            </form>
        </template>
    </Card>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useQueryCache } from '@pinia/colada'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Card from 'primevue/card'
import InputNumber from 'primevue/inputnumber'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Textarea from 'primevue/textarea'
import { DEFAULT_PROFILE } from '@/features/cms/defaults'
import { getProfile, profilePhotoUrl, saveProfile, uploadProfilePhoto } from '@/features/cms/services/cms.service'
import type { Profile } from '@/features/cms/types'
import { initials } from '@/features/cms/utils/content'

type MessageSeverity = 'success' | 'error' | 'warn'

const { t } = useI18n()
const queryCache = useQueryCache()
const form = ref<Profile>({ ...DEFAULT_PROFILE })
const saving = ref(false)
const uploading = ref(false)
const message = ref<{ severity: MessageSeverity; text: string } | null>(null)
const photoPreview = computed(() => profilePhotoUrl(form.value))

async function load() {
    try {
        form.value = { ...(await getProfile()) }
    } catch {
        form.value = { ...DEFAULT_PROFILE }
        message.value = { severity: 'error', text: t('admin.profile.loadError') }
    }
}

async function save() {
    message.value = null
    if (!form.value.displayName.trim()) {
        message.value = { severity: 'error', text: t('admin.profile.nameRequired') }
        return
    }
    saving.value = true
    try {
        form.value = await saveProfile(form.value)
        message.value = { severity: 'success', text: t('admin.profile.saved') }
        await queryCache.invalidateQueries({ key: ['cms'] })
    } catch {
        message.value = { severity: 'error', text: t('admin.profile.saveError') }
    } finally {
        saving.value = false
    }
}

async function onPhotoSelected(event: Event) {
    const input = event.target as HTMLInputElement
    const file = input.files?.[0]
    input.value = ''
    if (!file || !form.value.id) return
    message.value = null
    uploading.value = true
    try {
        form.value = await uploadProfilePhoto(form.value.id, file)
        message.value = { severity: 'success', text: t('admin.profile.photoSaved') }
        await queryCache.invalidateQueries({ key: ['cms'] })
    } catch {
        message.value = { severity: 'error', text: t('admin.profile.photoError') }
    } finally {
        uploading.value = false
    }
}

onMounted(load)
defineExpose({ load })
</script>

<style scoped>
.admin-form {
    display: flex;
    flex-direction: column;
    gap: var(--p-space-4);
}
.admin-form__grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: var(--p-space-4);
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
    gap: var(--p-space-4);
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
.admin-form__actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--p-space-2);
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
