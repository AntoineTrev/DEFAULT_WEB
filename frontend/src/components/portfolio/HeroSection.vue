<template>
    <section
        class="hero-section"
        aria-label="Introduction">
        <div class="hero-left">
            <p class="hero-greeting">{{ profile.greeting }}</p>
            <h1 class="hero-name">{{ profile.displayName }}</h1>
            <p class="hero-desc">{{ profile.tagline }}</p>
            <div class="hero-meta">
                <span class="hero-meta-item">
                    <i
                        class="fa-solid fa-location-dot"
                        aria-hidden="true" />
                    {{ profile.location }}
                </span>
                <span class="hero-meta-item">
                    <i
                        class="fa-solid fa-circle-check"
                        aria-hidden="true" />
                    {{ profile.availability }}
                </span>
            </div>
            <div class="hero-actions">
                <Button
                    class="btn-primary-green"
                    type="button"
                    @click="$emit('viewCv')">
                    {{ t('portfolio.hero.viewCv') }}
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
                    @click="$emit('downloadCv')">
                    Télécharger le CV
                    <i
                        class="fa-solid fa-download btn-fa-icon-right"
                        aria-hidden="true" />
                </Button>
                <Button
                    class="btn-secondary-white"
                    type="button"
                    severity="secondary"
                    outlined
                    @click="$emit('contact')">
                    Me contacter
                    <i
                        class="fa-solid fa-paper-plane btn-fa-icon-right"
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
                    :aria-label="t('portfolio.hero.photoAlt', { name: profile.displayName })" />
                <i
                    class="fa-solid fa-leaf hero-leaf-deco"
                    aria-hidden="true" />
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Avatar from 'primevue/avatar'
import Button from 'primevue/button'
import type { Profile } from '@/features/cms/types'

const { t } = useI18n()

defineProps<{
    profile: Profile
    photo: string
    avatarLabel: string
}>()

defineEmits<{
    viewCv: []
    downloadCv: []
    contact: []
}>()
</script>

<style scoped>
.hero-section {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--p-space-8);
    align-items: center;
    padding: var(--p-space-8) 0;
}
.hero-greeting {
    font-size: 28px;
    font-weight: 500;
    color: var(--p-app-on-surface);
    margin: 0 0 var(--p-space-1);
}
.hero-name {
    font-size: 44px;
    font-weight: 800;
    color: var(--p-app-accent);
    line-height: 1.1;
    margin: 0 0 var(--p-space-3);
}
.hero-desc {
    font-size: var(--p-font-size-base);
    color: var(--p-app-on-surface-muted);
    max-width: 460px;
    margin: 0 0 var(--p-space-4);
    line-height: 1.6;
}
.hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 18px;
    margin: 0 0 var(--p-space-5);
}
.hero-meta-item {
    display: inline-flex;
    align-items: center;
    gap: var(--p-space-2);
    font-size: 13px;
    color: var(--p-app-on-surface-muted);
}
.hero-meta-item i {
    color: var(--p-app-accent);
}
.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: var(--p-space-3);
}
.btn-fa-icon-right {
    margin-left: 6px;
}
:deep(.btn-primary-green.p-button) {
    background: var(--p-palette-foret-1);
    border: none;
    color: var(--p-palette-ciel-blanc);
    border-radius: var(--p-radius-full);
    padding: 0.65rem 1.3rem;
    font-weight: 600;
    transition: all 200ms ease;
}
:deep(.btn-primary-green.p-button:hover) {
    background: var(--p-palette-foret-2);
    transform: translateY(-1px);
    box-shadow: 0 var(--p-space-1) 10px rgba(62, 146, 114, 0.25);
}
:deep(.btn-secondary-white.p-button) {
    background: var(--p-app-surface);
    border: none;
    color: var(--p-app-on-surface);
    border-radius: var(--p-radius-full);
    padding: 0.65rem 1.3rem;
    font-weight: 600;
    box-shadow: 0 2px var(--p-space-2) rgba(0, 0, 0, 0.08);
    transition: all 200ms ease;
}
:deep(.btn-secondary-white.p-button:hover) {
    background: var(--p-app-surface-muted);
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
    background: var(--p-app-surface-muted);
    border-radius: 50%;
    top: -10px;
    right: -10px;
    z-index: 0;
}
:deep(.hero-avatar) {
    width: 190px;
    height: 190px;
    border: 6px solid var(--p-app-surface);
    box-shadow: 0 var(--p-space-2) var(--p-space-6) rgba(0, 0, 0, 0.12);
    z-index: 1;
}
:deep(.hero-avatar img) {
    width: 190px;
    height: 190px;
    object-fit: cover;
}
.hero-leaf-deco {
    position: absolute;
    bottom: 0;
    right: 0;
    font-size: 48px;
    color: var(--p-app-accent);
    transform: rotate(20deg);
    z-index: 2;
}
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
    .hero-actions,
    .hero-meta {
        justify-content: center;
    }
}
@media (max-width: 480px) {
    .hero-name {
        font-size: var(--p-font-size-2xl);
    }
    .hero-greeting {
        font-size: 22px;
    }
}
</style>
