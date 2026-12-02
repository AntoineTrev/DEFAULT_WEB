<template>
    <div class="portfolio-page">
        <div class="portfolio-shell">
            <!-- Header -->
            <header class="portfolio-header">
                <div class="portfolio-logo">
                    <i
                        class="fa-solid fa-leaf leaf-icon"
                        aria-hidden="true" />
                    <span class="logo-text">MonPortfolio</span>
                </div>
                <div class="portfolio-header-actions">
                    <Button
                        class="btn-contact"
                        type="button"
                        @click="scrollToContact">
                        <i
                            class="fa-solid fa-paper-plane btn-fa-icon"
                            aria-hidden="true" />
                        Me contacter
                    </Button>
                    <Button
                        class="btn-login"
                        type="button"
                        severity="secondary"
                        outlined
                        @click="onAccount">
                        <i
                            :class="[accountIcon, 'btn-fa-icon']"
                            aria-hidden="true" />
                        {{ accountLabel }}
                    </Button>
                </div>
            </header>

            <!-- Hero -->
            <section
                class="hero-section"
                aria-label="Introduction">
                <div class="hero-left">
                    <p class="hero-greeting">{{ profile.greeting }}</p>
                    <h1 class="hero-name">{{ profile.displayName }}</h1>
                    <p class="hero-desc">{{ profile.tagline }}</p>
                    <div class="hero-actions">
                        <Button
                            class="btn-primary-green"
                            type="button"
                            @click="scrollToSection('skills')">
                            Voir mon CV
                            <i
                                class="fa-solid fa-arrow-right btn-fa-icon-right"
                                aria-hidden="true" />
                        </Button>
                        <Button
                            class="btn-secondary-white"
                            type="button"
                            severity="secondary"
                            outlined
                            :disabled="!profile.cvUrl"
                            @click="openCv">
                            Télécharger le CV
                            <i
                                class="fa-solid fa-download btn-fa-icon-right"
                                aria-hidden="true" />
                        </Button>
                    </div>
                </div>
                <div class="hero-right">
                    <div class="hero-photo-wrap">
                        <div
                            class="hero-deco-circle"
                            aria-hidden="true" />
                        <Avatar
                            :image="photo"
                            :label="photo ? undefined : avatarLabel"
                            shape="circle"
                            class="hero-avatar"
                            :aria-label="`Photo de profil de ${profile.displayName}`" />
                        <!-- sparkle decorations -->
                        <svg
                            class="hero-sparkles"
                            viewBox="0 0 60 60"
                            aria-hidden="true">
                            <path
                                d="M30 2 L32 22 L30 26 L28 22 Z"
                                fill="#16A34A" />
                            <path
                                d="M2 30 L22 28 L26 30 L22 32 Z"
                                fill="#16A34A" />
                            <path
                                d="M58 30 L38 28 L34 30 L38 32 Z"
                                fill="#16A34A" />
                        </svg>
                        <i
                            class="fa-regular fa-leaf hero-leaf-deco"
                            aria-hidden="true" />
                    </div>
                </div>
            </section>

            <!-- Separator after hero -->
            <Divider
                align="center"
                class="section-divider">
                <i
                    class="fa-solid fa-mountain divider-icon"
                    aria-hidden="true" />
            </Divider>

            <!-- Skills -->
            <section
                id="skills"
                class="section-block"
                aria-labelledby="skills-title">
                <h2
                    id="skills-title"
                    class="section-title">
                    <i
                        class="fa-solid fa-code section-title-icon"
                        aria-hidden="true" />
                    Mes compétences
                </h2>
                <div class="skills-chips">
                    <span
                        v-for="tech in technologies"
                        :key="tech.id"
                        class="skill-chip">
                        <i
                            :class="[tech.icon || 'fa-solid fa-code', 'chip-icon']"
                            aria-hidden="true" />
                        {{ tech.name }}
                    </span>
                </div>
                <div class="skills-grid">
                    <Card
                        v-for="skill in skills"
                        :key="skill.id"
                        class="skill-card">
                        <template #content>
                            <div class="skill-card-header">
                                <div class="skill-card-title-wrap">
                                    <i
                                        :class="[skill.icon || 'fa-solid fa-code', 'skill-card-icon']"
                                        aria-hidden="true" />
                                    <span class="skill-card-title">{{ skill.title }}</span>
                                </div>
                                <Tag
                                    v-if="skill.badge"
                                    :value="skill.badge"
                                    class="skill-tag" />
                            </div>
                            <ul class="skill-list">
                                <li
                                    v-for="(bullet, index) in skill.bullets ?? []"
                                    :key="index">
                                    {{ bullet }}
                                </li>
                            </ul>
                            <div class="skill-level-row">
                                <span class="skill-level-label">Niveau</span>
                                <span class="skill-level-value">{{ skill.level }} %</span>
                            </div>
                            <ProgressBar
                                :value="skill.level"
                                :showValue="false"
                                class="skill-progress" />
                        </template>
                    </Card>
                </div>
            </section>

            <Divider
                align="center"
                class="section-divider">
                <i
                    class="fa-solid fa-tree divider-icon"
                    aria-hidden="true" />
            </Divider>

            <!-- Experience -->
            <section
                id="experience"
                class="section-block"
                aria-labelledby="exp-title">
                <h2
                    id="exp-title"
                    class="section-title">
                    <i
                        class="fa-solid fa-briefcase section-title-icon"
                        aria-hidden="true" />
                    Expérience
                </h2>
                <div class="timeline-list">
                    <div
                        v-for="experience in experiences"
                        :key="experience.id"
                        class="timeline-row">
                        <div class="tl-date"><span class="tl-date-tag">{{ experience.period }}</span></div>
                        <div class="tl-marker-col">
                            <span
                                class="tl-dot"
                                aria-hidden="true" />
                        </div>
                        <div class="tl-main">
                            <div class="tl-role">{{ experience.role }}</div>
                            <div class="tl-company">{{ experience.company }}</div>
                        </div>
                        <div class="tl-desc">{{ experience.description }}</div>
                        <div class="tl-tags">
                            <span
                                v-for="tag in experience.tags ?? []"
                                :key="tag"
                                class="tl-tag">
                                {{ tag }}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            <Divider
                align="center"
                class="section-divider">
                <i
                    class="fa-solid fa-graduation-cap divider-icon"
                    aria-hidden="true" />
            </Divider>

            <!-- Formation -->
            <section
                id="formation"
                class="section-block"
                aria-labelledby="form-title">
                <h2
                    id="form-title"
                    class="section-title">
                    <i
                        class="fa-solid fa-graduation-cap section-title-icon"
                        aria-hidden="true" />
                    Formation
                </h2>
                <div class="formation-list">
                    <div
                        v-for="item in education"
                        :key="item.id"
                        class="formation-row">
                        <div class="tl-date"><span class="tl-date-tag">{{ item.period }}</span></div>
                        <div class="tl-marker-col">
                            <span
                                class="tl-dot"
                                aria-hidden="true" />
                        </div>
                        <div class="formation-main">
                            <div class="tl-role">{{ item.school }}</div>
                            <div class="tl-company">{{ item.degree }}</div>
                        </div>
                        <div class="formation-desc">{{ item.description }}</div>
                    </div>
                </div>
            </section>

            <Divider
                align="center"
                class="section-divider">
                <i
                    class="fa-solid fa-leaf divider-icon"
                    aria-hidden="true" />
            </Divider>

            <!-- Contact -->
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
                    Contact
                </h2>
                <div class="contact-grid">
                    <Card class="contact-form-card">
                        <template #content>
                            <form
                                class="contact-form"
                                @submit.prevent="onSubmitContact">
                                <div class="contact-form-row">
                                    <div class="form-field">
                                        <label
                                            for="c-name"
                                            class="form-label">
                                            Nom
                                            <span class="required">*</span>
                                        </label>
                                        <InputText
                                            id="c-name"
                                            v-model="contactName"
                                            placeholder="Votre nom"
                                            class="form-input"
                                            :class="{ 'p-invalid': !!contactErrors.name }" />
                                        <small
                                            v-if="contactErrors.name"
                                            class="form-error">
                                            {{ contactErrors.name }}
                                        </small>
                                    </div>
                                    <div class="form-field">
                                        <label
                                            for="c-email"
                                            class="form-label">
                                            Email
                                            <span class="required">*</span>
                                        </label>
                                        <InputText
                                            id="c-email"
                                            v-model="contactEmail"
                                            type="email"
                                            placeholder="votre@email.com"
                                            class="form-input"
                                            :class="{ 'p-invalid': !!contactErrors.email }" />
                                        <small
                                            v-if="contactErrors.email"
                                            class="form-error">
                                            {{ contactErrors.email }}
                                        </small>
                                    </div>
                                </div>
                                <div class="form-field">
                                    <label
                                        for="c-message"
                                        class="form-label">
                                        Message
                                        <span class="required">*</span>
                                    </label>
                                    <Textarea
                                        id="c-message"
                                        v-model="contactMessage"
                                        rows="3"
                                        placeholder="Votre message…"
                                        class="form-textarea"
                                        :class="{ 'p-invalid': !!contactErrors.message }" />
                                    <small
                                        v-if="contactErrors.message"
                                        class="form-error">
                                        {{ contactErrors.message }}
                                    </small>
                                </div>
                                <!-- Honeypot: hidden from users and assistive tech, filled only by bots. -->
                                <div
                                    class="contact-honeypot"
                                    aria-hidden="true">
                                    <label for="c-website">Site web</label>
                                    <InputText
                                        id="c-website"
                                        v-model="honeypot"
                                        tabindex="-1"
                                        autocomplete="off" />
                                </div>
                                <Message
                                    v-if="contactFeedback"
                                    :severity="contactFeedback.severity"
                                    :closable="false"
                                    class="contact-feedback">
                                    {{ contactFeedback.text }}
                                </Message>
                                <Button
                                    type="submit"
                                    class="btn-submit w-full"
                                    :loading="contactSending"
                                    :disabled="contactSending">
                                    <i
                                        class="fa-solid fa-paper-plane btn-fa-icon"
                                        aria-hidden="true" />
                                    Envoyer
                                </Button>
                            </form>
                        </template>
                    </Card>
                    <Card class="contact-info-card">
                        <template #content>
                            <div class="contact-info-content">
                                <div class="contact-info-item">
                                    <i
                                        class="fa-regular fa-envelope contact-info-icon"
                                        aria-hidden="true" />
                                    <div>
                                        <div class="contact-info-title">Email</div>
                                        <div class="contact-info-text">{{ profile.email }}</div>
                                    </div>
                                </div>
                                <div class="contact-info-item">
                                    <i
                                        class="fa-solid fa-location-dot contact-info-icon"
                                        aria-hidden="true" />
                                    <div>
                                        <div class="contact-info-title">Localisation</div>
                                        <div class="contact-info-text">{{ profile.location }}</div>
                                    </div>
                                </div>
                            </div>
                            <svg
                                class="contact-hills"
                                viewBox="0 0 400 120"
                                aria-hidden="true"
                                preserveAspectRatio="none">
                                <path
                                    d="M0,120 L0,80 Q60,40 120,70 Q180,100 240,60 Q320,20 400,50 L400,120 Z"
                                    fill="#BBF7D0"
                                    opacity="0.8" />
                                <path
                                    d="M0,120 L0,95 Q80,65 160,90 Q240,115 320,80 Q360,65 400,75 L400,120 Z"
                                    fill="#86EFAC"
                                    opacity="0.7" />
                                <path
                                    d="M30,120 L30,95 L42,70 L54,95 L54,120Z"
                                    fill="#15803D" />
                                <path
                                    d="M60,120 L60,85 L74,55 L88,85 L88,120Z"
                                    fill="#14532D" />
                                <path
                                    d="M95,120 L95,90 L108,62 L121,90 L121,120Z"
                                    fill="#15803D" />
                                <path
                                    d="M300,120 L300,88 L314,60 L328,88 L328,120Z"
                                    fill="#14532D" />
                                <path
                                    d="M335,120 L335,93 L348,68 L361,93 L361,120Z"
                                    fill="#15803D" />
                            </svg>
                        </template>
                    </Card>
                </div>
            </section>

            <!-- Footer decorative band -->
            <div
                class="portfolio-footer-art"
                aria-hidden="true">
                <svg
                    viewBox="0 0 960 140"
                    preserveAspectRatio="none">
                    <path
                        d="M0,140 L0,90 Q80,50 160,80 Q240,110 320,70 Q400,30 480,60 Q560,90 640,50 Q720,10 800,45 Q880,80 960,60 L960,140 Z"
                        fill="#BBF7D0"
                        opacity="0.9" />
                    <path
                        d="M0,140 L0,105 Q100,75 200,100 Q300,125 400,95 Q500,65 600,90 Q700,115 800,85 Q900,55 960,75 L960,140 Z"
                        fill="#86EFAC"
                        opacity="0.8" />
                    <rect
                        x="40"
                        y="70"
                        width="8"
                        height="70"
                        rx="2"
                        fill="#14532D" />
                    <path
                        d="M44,20 L20,80 L68,80 Z"
                        fill="#15803D" />
                    <path
                        d="M44,45 L26,95 L62,95 Z"
                        fill="#16A34A" />
                    <rect
                        x="110"
                        y="60"
                        width="10"
                        height="80"
                        rx="2"
                        fill="#14532D" />
                    <path
                        d="M115,5 L85,75 L145,75 Z"
                        fill="#15803D" />
                    <path
                        d="M115,35 L90,100 L140,100 Z"
                        fill="#16A34A" />
                    <rect
                        x="800"
                        y="65"
                        width="9"
                        height="75"
                        rx="2"
                        fill="#14532D" />
                    <path
                        d="M804,15 L778,80 L830,80 Z"
                        fill="#15803D" />
                    <path
                        d="M804,42 L782,98 L826,98 Z"
                        fill="#16A34A" />
                    <rect
                        x="870"
                        y="55"
                        width="10"
                        height="85"
                        rx="2"
                        fill="#14532D" />
                    <path
                        d="M875,0 L845,70 L905,70 Z"
                        fill="#15803D" />
                    <path
                        d="M875,30 L850,95 L900,95 Z"
                        fill="#16A34A" />
                </svg>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import Card from 'primevue/card'
import Divider from 'primevue/divider'
import InputText from 'primevue/inputtext'
import Message from 'primevue/message'
import ProgressBar from 'primevue/progressbar'
import Tag from 'primevue/tag'
import Textarea from 'primevue/textarea'
import { useAuthStore } from '@/features/auth/stores/auth'
import { usePortfolioContent } from '@/features/cms/composables/usePortfolioContent'
import { createMessage, profilePhotoUrl } from '@/features/cms/services/cms.service'
import { hasContactErrors, initials, validateContactInput, type ContactErrors } from '@/features/cms/utils/content'

const router = useRouter()
const auth = useAuthStore()
const { profile, technologies, skills, experiences, education } = usePortfolioContent()

const isAdmin = computed(() => auth.user?.role === 'admin')
const accountLabel = computed(() => {
    if (isAdmin.value) return 'Administration'
    if (auth.isAuthenticated) return 'Mon compte'
    return 'Se connecter'
})
const accountIcon = computed(() => (isAdmin.value ? 'fa-solid fa-gauge-high' : 'fa-solid fa-user'))
const photo = computed(() => profilePhotoUrl(profile.value))
const avatarLabel = computed(() => initials(profile.value.displayName))

function scrollToContact() {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
}
function scrollToSection(id: string) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
}
function onAccount() {
    if (isAdmin.value) router.push('/admin')
    else if (auth.isAuthenticated) router.push('/settings/username')
    else router.push('/login')
}
function openCv() {
    if (profile.value.cvUrl) window.open(profile.value.cvUrl, '_blank', 'noopener,noreferrer')
}

const contactName = ref('')
const contactEmail = ref('')
const contactMessage = ref('')
const contactErrors = ref<ContactErrors>({})
const contactSending = ref(false)
const contactFeedback = ref<{ severity: 'success' | 'error'; text: string } | null>(null)
// Hidden field: only bots fill it. A filled value silently discards the message.
const honeypot = ref('')

async function onSubmitContact() {
    contactFeedback.value = null
    const input = { name: contactName.value, email: contactEmail.value, message: contactMessage.value }
    contactErrors.value = validateContactInput(input)
    if (hasContactErrors(contactErrors.value)) return
    if (honeypot.value) {
        contactFeedback.value = { severity: 'success', text: 'Merci ! Votre message a bien été envoyé.' }
        contactName.value = ''
        contactEmail.value = ''
        contactMessage.value = ''
        return
    }

    contactSending.value = true
    try {
        await createMessage(input)
        contactFeedback.value = { severity: 'success', text: 'Merci ! Votre message a bien été envoyé.' }
        contactName.value = ''
        contactEmail.value = ''
        contactMessage.value = ''
    } catch {
        contactFeedback.value = {
            severity: 'error',
            text: "L'envoi a échoué. Merci de réessayer dans un instant.",
        }
    } finally {
        contactSending.value = false
    }
}
</script>

<style scoped>
.portfolio-page {
    min-height: 100vh;
    background: linear-gradient(180deg, #f4faf5 0%, #ffffff 40%, #eef7f0 100%);
    padding: 24px 16px 40px;
}
.portfolio-shell {
    position: relative;
    max-width: 960px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 24px;
    box-shadow: 0 4px 14px rgba(21, 128, 61, 0.08);
    padding: 0 24px 160px;
    overflow: hidden;
}

/* Header */
.portfolio-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 16px 0;
    gap: 12px;
}
.portfolio-logo {
    display: flex;
    align-items: center;
    gap: 8px;
}
.leaf-icon {
    color: #15803d;
    font-size: 24px;
    transform: rotate(-12deg);
}
.logo-text {
    font-weight: 700;
    font-size: 18px;
    color: #14532d;
}
.portfolio-header-actions {
    display: flex;
    align-items: center;
    gap: 12px;
}
.btn-fa-icon {
    margin-right: 6px;
}
.btn-fa-icon-right {
    margin-left: 6px;
}

:deep(.btn-contact.p-button) {
    background: #15803d;
    border: none;
    color: #fff;
    border-radius: 9999px;
    padding: 0.6rem 1.2rem;
    font-weight: 600;
    transition: all 200ms ease;
}
:deep(.btn-contact.p-button:hover) {
    background: #166534;
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(21, 128, 61, 0.25);
}
:deep(.btn-login.p-button) {
    background: #e8f5e9;
    border: 1px solid #86efac;
    color: #14532d;
    border-radius: 9999px;
    padding: 0.6rem 1.2rem;
    font-weight: 600;
    transition: all 200ms ease;
}
:deep(.btn-login.p-button:hover) {
    background: #d1fae5;
    transform: translateY(-1px);
}

/* Hero */
.hero-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
    align-items: center;
    padding: 32px 0;
}
.hero-greeting {
    font-size: 28px;
    font-weight: 500;
    color: #14532d;
    margin: 0 0 4px;
}
.hero-name {
    font-size: 44px;
    font-weight: 800;
    color: #15803d;
    line-height: 1.1;
    margin: 0 0 12px;
}
.hero-desc {
    font-size: 16px;
    color: #4b5563;
    max-width: 380px;
    margin: 0 0 20px;
    line-height: 1.6;
}
.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}
:deep(.btn-primary-green.p-button) {
    background: #15803d;
    border: none;
    color: #fff;
    border-radius: 9999px;
    padding: 0.65rem 1.3rem;
    font-weight: 600;
    transition: all 200ms ease;
}
:deep(.btn-primary-green.p-button:hover) {
    background: #166534;
    transform: translateY(-1px);
    box-shadow: 0 4px 10px rgba(21, 128, 61, 0.25);
}
:deep(.btn-secondary-white.p-button) {
    background: #ffffff;
    border: none;
    color: #14532d;
    border-radius: 9999px;
    padding: 0.65rem 1.3rem;
    font-weight: 600;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    transition: all 200ms ease;
}
:deep(.btn-secondary-white.p-button:hover) {
    background: #f0fdf4;
    transform: translateY(-1px);
}
.hero-right {
    display: flex;
    justify-content: center;
    align-items: center;
}
.hero-photo-wrap {
    position: relative;
    width: 230px;
    height: 230px;
    display: flex;
    align-items: center;
    justify-content: center;
}
.hero-deco-circle {
    position: absolute;
    width: 150px;
    height: 150px;
    background: #dcf2e0;
    border-radius: 50%;
    top: -10px;
    right: -10px;
    z-index: 0;
}
:deep(.hero-avatar) {
    width: 190px;
    height: 190px;
    border: 6px solid #fff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    z-index: 1;
}
:deep(.hero-avatar img) {
    width: 190px;
    height: 190px;
    object-fit: cover;
}
.hero-sparkles {
    position: absolute;
    width: 60px;
    height: 60px;
    top: 0;
    left: -10px;
    z-index: 2;
}
.hero-leaf-deco {
    position: absolute;
    bottom: 0;
    right: 0;
    font-size: 48px;
    color: #15803d;
    transform: rotate(20deg);
    z-index: 2;
}

/* Dividers */
:deep(.section-divider.p-divider) {
    margin: 8px 0;
}
:deep(.section-divider.p-divider .p-divider-content) {
    background: transparent;
}
.divider-icon {
    color: #15803d;
    font-size: 28px;
}

/* Sections */
.section-block {
    padding: 24px 0;
}
.section-title {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 22px;
    font-weight: 700;
    color: #14532d;
    margin: 0 0 20px;
}
.section-title-icon {
    color: #15803d;
    font-size: 22px;
}

/* Skills */
.skills-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 24px;
}
.skill-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #e8f5e9;
    color: #14532d;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 9999px;
    font-size: 14px;
}
.chip-icon {
    color: #15803d;
}
.skills-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}
:deep(.skill-card.p-card) {
    border-radius: 16px;
    box-shadow: 0 4px 14px rgba(21, 128, 61, 0.08);
    border: none;
    transition: box-shadow 200ms ease;
}
:deep(.skill-card.p-card:hover) {
    box-shadow: 0 6px 20px rgba(21, 128, 61, 0.15);
}
:deep(.skill-card .p-card-body),
:deep(.skill-card .p-card-content) {
    padding: 16px;
}
.skill-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}
.skill-card-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
}
.skill-card-icon {
    color: #15803d;
    font-size: 20px;
}
.skill-card-title {
    font-weight: 700;
    font-size: 18px;
    color: #14532d;
}
:deep(.skill-tag.p-tag) {
    background: #e8f5e9;
    color: #15803d;
    font-size: 12px;
    border-radius: 9999px;
    padding: 4px 10px;
}
.skill-list {
    list-style: disc;
    padding-left: 20px;
    margin: 0 0 14px;
    color: #374151;
    font-size: 13px;
    line-height: 1.7;
}
.skill-list li::marker {
    color: #15803d;
}
.skill-level-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
    font-size: 13px;
}
.skill-level-label {
    font-weight: 500;
    color: #374151;
}
.skill-level-value {
    font-weight: 600;
    color: #1f2937;
}
:deep(.skill-progress.p-progressbar) {
    height: 8px;
    border-radius: 9999px;
    background: #e5e7eb;
}
:deep(.skill-progress .p-progressbar-value) {
    background: linear-gradient(90deg, #16a34a, #15803d);
    border-radius: 9999px;
    transition: width 800ms ease-out;
}

/* Timeline (Experience) */
.timeline-list {
    display: flex;
    flex-direction: column;
}
.timeline-row {
    display: grid;
    grid-template-columns: 130px 24px 1.2fr 1.6fr auto;
    gap: 16px;
    align-items: start;
    padding: 10px 0;
    border-bottom: 1px solid #e5e7eb;
}
.timeline-row:last-child {
    border-bottom: none;
}
.tl-date-tag {
    display: inline-block;
    background: #e8f5e9;
    color: #14532d;
    font-size: 13px;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 9999px;
}
.tl-marker-col {
    display: flex;
    justify-content: center;
    padding-top: 4px;
}
.tl-dot {
    width: 12px;
    height: 12px;
    background: #15803d;
    border-radius: 50%;
    box-shadow: 0 0 0 4px #bbf7d0;
    display: block;
}
.tl-role {
    font-weight: 700;
    font-size: 14px;
    color: #1f2937;
}
.tl-company {
    font-size: 13px;
    color: #15803d;
    margin-top: 2px;
}
.tl-desc {
    font-size: 12.5px;
    color: #4b5563;
    line-height: 1.5;
}
.tl-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.tl-tag {
    background: #e8f5e9;
    color: #14532d;
    font-size: 12px;
    padding: 4px 8px;
    border-radius: 9999px;
}

/* Formation */
.formation-list {
    display: flex;
    flex-direction: column;
}
.formation-row {
    display: grid;
    grid-template-columns: 130px 24px 1fr 1.2fr;
    gap: 16px;
    align-items: start;
    padding: 10px 0;
    border-bottom: 1px solid #e5e7eb;
}
.formation-row:last-child {
    border-bottom: none;
}
.formation-main .tl-role {
    font-weight: 700;
}
.formation-main .tl-company {
    color: #15803d;
}
.formation-desc {
    font-size: 12.5px;
    color: #4b5563;
    line-height: 1.5;
    padding-left: 16px;
    border-left: 1px solid #d1d5db;
}

/* Contact */
.contact-grid {
    display: grid;
    grid-template-columns: 1.8fr 1fr;
    gap: 24px;
}
:deep(.contact-form-card.p-card),
:deep(.contact-info-card.p-card) {
    border-radius: 16px;
    border: none;
    box-shadow: 0 4px 14px rgba(21, 128, 61, 0.08);
}
:deep(.contact-form-card .p-card-body),
:deep(.contact-form-card .p-card-content),
:deep(.contact-info-card .p-card-body),
:deep(.contact-info-card .p-card-content) {
    padding: 20px;
}
.contact-form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 16px;
    margin-bottom: 16px;
}
.form-field {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 16px;
}
.contact-form-row .form-field {
    margin-bottom: 0;
}
.form-label {
    font-size: 13px;
    font-weight: 600;
    color: #1f2937;
}
.required {
    color: #dc2626;
}
:deep(.form-input.p-inputtext),
:deep(.form-textarea.p-textarea) {
    border: 1px solid #d1d5db;
    border-radius: 8px;
    font-size: 14px;
}
:deep(.form-input.p-inputtext:focus),
:deep(.form-textarea.p-textarea:focus) {
    border-color: #15803d;
    box-shadow: 0 0 0 3px rgba(21, 128, 61, 0.2);
}
.form-error {
    color: #dc2626;
    font-size: 12px;
}
.contact-honeypot {
    position: absolute;
    left: -9999px;
    width: 1px;
    height: 1px;
    overflow: hidden;
}
.contact-feedback {
    margin-bottom: 16px;
}
:deep(.btn-submit.p-button) {
    background: #15803d;
    border: none;
    color: #fff;
    border-radius: 9999px;
    padding: 0.75rem 1.5rem;
    font-weight: 600;
    width: 100%;
    justify-content: center;
    transition: all 200ms ease;
}
:deep(.btn-submit.p-button:hover) {
    background: #166534;
    transform: translateY(-1px);
}
.contact-info-card {
    position: relative;
    overflow: hidden;
}
:deep(.contact-info-card.p-card) {
    background: linear-gradient(180deg, #f1f8f2 0%, #e3f2e6 100%);
}
.contact-info-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    gap: 20px;
}
.contact-info-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
}
.contact-info-icon {
    color: #15803d;
    font-size: 20px;
    margin-top: 2px;
}
.contact-info-title {
    font-weight: 700;
    color: #1f2937;
    margin-bottom: 2px;
}
.contact-info-text {
    font-size: 13px;
    color: #4b5563;
}
.contact-hills {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 120px;
    pointer-events: none;
}

/* Footer art */
.portfolio-footer-art {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 140px;
    pointer-events: none;
}
.portfolio-footer-art svg {
    width: 100%;
    height: 100%;
}

/* Responsive */
@media (max-width: 768px) {
    .hero-section {
        grid-template-columns: 1fr;
        text-align: center;
    }
    .hero-left {
        order: 2;
    }
    .hero-right {
        order: 1;
    }
    .hero-desc {
        max-width: 100%;
    }
    .hero-actions {
        justify-content: center;
    }
    .skills-grid {
        grid-template-columns: 1fr;
    }
    .timeline-row {
        grid-template-columns: 1fr;
        gap: 8px;
    }
    .tl-marker-col {
        display: none;
    }
    .formation-row {
        grid-template-columns: 1fr;
        gap: 8px;
    }
    .formation-desc {
        padding-left: 0;
        border-left: none;
    }
    .contact-grid {
        grid-template-columns: 1fr;
    }
    .contact-form-row {
        grid-template-columns: 1fr;
    }
    .portfolio-header-actions .btn-contact,
    .portfolio-header-actions .btn-login {
        padding: 0.5rem 0.8rem;
        font-size: 13px;
    }
}
@media (max-width: 480px) {
    .hero-name {
        font-size: 32px;
    }
    .hero-greeting {
        font-size: 22px;
    }
    .portfolio-shell {
        padding: 0 16px 160px;
    }
}
</style>
