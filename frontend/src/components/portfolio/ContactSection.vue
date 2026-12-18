<template>
    <section
        id="contact"
        class="section-block contact-section"
        aria-labelledby="contact-title">
        <h2
            id="contact-title"
            class="section-title">
            <i
                class="fa-solid fa-paper-plane section-title-icon"
                aria-hidden="true" />
            {{ t('portfolio.contact.title') }}
        </h2>
        <div class="contact-grid">
            <Card class="contact-form-card">
                <template #content>
                    <form
                        class="contact-form"
                        @submit.prevent="onSubmit">
                        <div class="contact-form-row">
                            <div class="form-field">
                                <label
                                    for="c-name"
                                    class="form-label">
                                    {{ t('portfolio.contact.name') }}
                                    <span class="required">*</span>
                                </label>
                                <InputText
                                    id="c-name"
                                    v-model="name"
                                    :placeholder="t('portfolio.contact.namePlaceholder')"
                                    class="form-input"
                                    :class="{ 'p-invalid': !!errors.name }" />
                                <small
                                    v-if="errors.name"
                                    class="form-error">
                                    {{ t(errors.name.key, errors.name.params ?? {}) }}
                                </small>
                            </div>
                            <div class="form-field">
                                <label
                                    for="c-email"
                                    class="form-label">
                                    {{ t('portfolio.contact.email') }}
                                    <span class="required">*</span>
                                </label>
                                <InputText
                                    id="c-email"
                                    v-model="email"
                                    type="email"
                                    :placeholder="t('portfolio.contact.emailPlaceholder')"
                                    class="form-input"
                                    :class="{ 'p-invalid': !!errors.email }" />
                                <small
                                    v-if="errors.email"
                                    class="form-error">
                                    {{ t(errors.email.key, errors.email.params ?? {}) }}
                                </small>
                            </div>
                        </div>
                        <div class="form-field">
                            <label
                                for="c-message"
                                class="form-label">
                                {{ t('portfolio.contact.message') }}
                                <span class="required">*</span>
                            </label>
                            <Textarea
                                id="c-message"
                                v-model="message"
                                rows="3"
                                :placeholder="t('portfolio.contact.messagePlaceholder')"
                                class="form-textarea"
                                :class="{ 'p-invalid': !!errors.message }" />
                            <small
                                v-if="errors.message"
                                class="form-error">
                                {{ t(errors.message.key, errors.message.params ?? {}) }}
                            </small>
                        </div>
                        <!-- Honeypot: hidden from users and assistive tech, filled only by bots. -->
                        <div
                            class="contact-honeypot"
                            aria-hidden="true">
                            <label for="c-website">{{ t('portfolio.contact.website') }}</label>
                            <InputText
                                id="c-website"
                                v-model="honeypot"
                                tabindex="-1"
                                autocomplete="off" />
                        </div>
                        <Message
                            v-if="feedback"
                            :severity="feedback.severity"
                            :closable="false"
                            class="contact-feedback">
                            {{ feedback.text }}
                        </Message>
                        <Button
                            type="submit"
                            class="btn-submit w-full"
                            :loading="sending"
                            :disabled="sending">
                            <i
                                class="fa-solid fa-paper-plane btn-fa-icon"
                                aria-hidden="true" />
                            {{ t('portfolio.contact.send') }}
                        </Button>
                    </form>
                </template>
            </Card>
            <Card class="contact-info-card">
                <template #content>
                    <div class="contact-info-content">
                        <div class="contact-info-item">
                            <i
                                class="fa-solid fa-envelope contact-info-icon"
                                aria-hidden="true" />
                            <div>
                                <div class="contact-info-title">{{ t('portfolio.contact.email') }}</div>
                                <a
                                    class="contact-info-text contact-info-link"
                                    :href="`mailto:${profile.email}`">
                                    {{ profile.email }}
                                </a>
                            </div>
                        </div>
                        <div class="contact-info-item">
                            <i
                                class="fa-solid fa-location-dot contact-info-icon"
                                aria-hidden="true" />
                            <div>
                                <div class="contact-info-title">{{ t('portfolio.contact.location') }}</div>
                                <div class="contact-info-text">{{ profile.location }}</div>
                            </div>
                        </div>
                        <div
                            v-if="profile.github"
                            class="contact-info-item">
                            <i
                                class="fa-brands fa-github contact-info-icon"
                                aria-hidden="true" />
                            <div>
                                <div class="contact-info-title">GitHub</div>
                                <a
                                    class="contact-info-text contact-info-link"
                                    :href="profile.github"
                                    target="_blank"
                                    rel="noopener noreferrer">
                                    {{ profile.github.replace('https://', '') }}
                                </a>
                            </div>
                        </div>
                    </div>
                </template>
            </Card>
        </div>
    </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import Button from 'primevue/button'
import Card from 'primevue/card'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import Textarea from 'primevue/textarea'
import type { Profile } from '@/features/cms/types'
import { createMessage } from '@/features/cms/services/cms.service'
import { hasContactErrors, validateContactInput, type ContactErrorMap } from '@/features/cms/utils/content'

const { t } = useI18n()

defineProps<{
    profile: Profile
}>()

const name = ref('')
const email = ref('')
const message = ref('')
const errors = ref<ContactErrorMap>({})
const sending = ref(false)
const feedback = ref<{ severity: 'success' | 'error'; text: string } | null>(null)
// Hidden field: only bots fill it. A filled value silently discards the message.
const honeypot = ref('')

async function onSubmit() {
    feedback.value = null
    const input = { name: name.value, email: email.value, message: message.value }
    errors.value = validateContactInput(input)
    if (hasContactErrors(errors.value)) return
    if (honeypot.value) {
        feedback.value = { severity: 'success', text: t('portfolio.contact.success') }
        name.value = ''
        email.value = ''
        message.value = ''
        return
    }

    sending.value = true
    try {
        await createMessage(input)
        feedback.value = {
            severity: 'success',
            text: t('portfolio.contact.success'),
        }
        name.value = ''
        email.value = ''
        message.value = ''
    } catch {
        feedback.value = {
            severity: 'error',
            text: t('portfolio.contact.error'),
        }
    } finally {
        sending.value = false
    }
}
</script>

<style scoped>
.section-block {
    padding: var(--p-space-6) 0;
}
.section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 22px;
    font-weight: 700;
    color: var(--p-app-on-surface);
    margin: 0 0 var(--p-space-5);
}
.section-title-icon {
    color: var(--p-app-accent);
    font-size: 22px;
}
.contact-grid {
    display: grid;
    grid-template-columns: 1.8fr 1fr;
    gap: var(--p-space-6);
}
:deep(.contact-form-card.p-card),
:deep(.contact-info-card.p-card) {
    border-radius: var(--p-radius-lg);
    border: none;
    box-shadow: 0 var(--p-space-1) 14px rgba(62, 146, 114, 0.08);
}
:deep(.contact-form-card .p-card-body),
:deep(.contact-form-card .p-card-content),
:deep(.contact-info-card .p-card-body),
:deep(.contact-info-card .p-card-content) {
    padding: var(--p-space-5);
}
.contact-form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--p-space-4);
    margin-bottom: var(--p-space-4);
}
.form-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: var(--p-space-4);
}
.contact-form-row .form-field {
    margin-bottom: 0;
}
.form-label {
    font-size: 13px;
    font-weight: 600;
    color: var(--p-app-on-surface);
}
.required {
    color: #dc2626;
}
:deep(.form-input.p-inputtext),
:deep(.form-textarea.p-textarea) {
    border: 1px solid var(--p-app-accent-border);
    border-radius: var(--p-radius-md);
    font-size: 14px;
}
:deep(.form-input.p-inputtext:focus),
:deep(.form-textarea.p-textarea:focus) {
    border-color: var(--p-app-accent);
    box-shadow: 0 0 0 3px rgba(62, 146, 114, 0.2);
}
.form-error {
    color: #dc2626;
    font-size: var(--p-font-size-xs);
}
.contact-honeypot {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
}
.contact-feedback {
    margin-bottom: var(--p-space-4);
}
:deep(.btn-submit.p-button) {
    background: var(--p-palette-foret-1);
    border: none;
    color: var(--p-palette-ciel-blanc);
    border-radius: var(--p-radius-full);
    padding: var(--p-space-3) var(--p-space-6);
    font-weight: 600;
    width: 100%;
    justify-content: center;
    transition: all 200ms ease;
}
:deep(.btn-submit.p-button:hover) {
    background: var(--p-palette-foret-2);
    transform: translateY(-1px);
}
.btn-fa-icon {
    margin-right: 6px;
}
.contact-info-card {
    position: relative;
    overflow: hidden;
}
:deep(.contact-info-card.p-card) {
    background: linear-gradient(180deg, var(--p-app-surface) 0%, var(--p-app-surface-muted) 100%);
}
.contact-info-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: var(--p-space-5);
}
.contact-info-item {
    display: flex;
    align-items: flex-start;
    gap: var(--p-space-3);
}
.contact-info-icon {
    color: var(--p-app-accent);
    font-size: var(--p-font-size-lg);
    margin-top: 2px;
    width: 22px;
    text-align: center;
}
.contact-info-title {
    font-weight: 600;
    color: var(--p-app-on-surface);
    margin-bottom: 2px;
}
.contact-info-text {
    color: var(--p-app-on-surface-muted);
    font-size: 14px;
    word-break: break-word;
}
.contact-info-link {
    text-decoration: none;
}
.contact-info-link:hover {
    text-decoration: underline;
    color: var(--p-app-accent);
}
@media (max-width: 768px) {
    .contact-grid {
        grid-template-columns: 1fr;
    }
    .contact-form-row {
        grid-template-columns: 1fr;
    }
}
</style>
