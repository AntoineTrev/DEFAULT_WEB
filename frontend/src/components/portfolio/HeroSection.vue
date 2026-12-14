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
    max-width: 460px;
    margin: 0 0 16px;
    line-height: 1.6;
}
.hero-meta {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 18px;
    margin: 0 0 20px;
}
.hero-meta-item {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #4b5563;
}
.hero-meta-item i {
    color: #15803d;
}
.hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}
.btn-fa-icon-right {
    margin-left: 6px;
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
        font-size: 32px;
    }
    .hero-greeting {
        font-size: 22px;
    }
}
</style>
