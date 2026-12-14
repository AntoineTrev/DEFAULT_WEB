<route lang="json">
{
    "meta": {
        "public": true
    }
}
</route>

<template>
    <main class="notfound-page">
        <section class="notfound-card">
            <p class="notfound-code">{{ t('notFound.code') }}</p>
            <p class="notfound-kicker">{{ t('notFound.eyebrow') }}</p>
            <h1 class="notfound-title">{{ t('notFound.title') }}</h1>
            <p class="notfound-text">{{ t('notFound.text') }}</p>
            <div class="notfound-actions">
                <Button
                    type="button"
                    :label="t('notFound.home')"
                    icon="fa-solid fa-house"
                    @click="router.push('/')" />
                <Button
                    type="button"
                    :label="t('notFound.contact')"
                    icon="fa-solid fa-paper-plane"
                    severity="secondary"
                    outlined
                    @click="router.push('/#contact')" />
            </div>
            <p class="notfound-hint">{{ t('notFound.hint') }}</p>
        </section>
    </main>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'
import Button from 'primevue/button'

const { t } = useI18n()
const router = useRouter()
</script>

<style scoped>
.notfound-page {
    min-height: calc(100vh - 8rem);
    display: grid;
    place-items: center;
    padding: 2rem 1rem 3rem;
}

.notfound-card {
    width: min(100%, 42rem);
    padding: 2.5rem 2rem;
    border: 1px solid #dbe7dc;
    border-radius: 24px;
    background:
        radial-gradient(circle at top right, rgba(187, 247, 208, 0.7), transparent 35%),
        linear-gradient(180deg, #ffffff 0%, #f6fbf7 100%);
    box-shadow: 0 10px 30px rgba(21, 128, 61, 0.08);
    text-align: center;
}

.notfound-code {
    margin: 0;
    font-size: clamp(4rem, 12vw, 7rem);
    line-height: 0.95;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: #15803d;
}

.notfound-kicker {
    margin: 1rem 0 0;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: #4b7a57;
}

.notfound-title {
    margin: 0.75rem 0 0;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    line-height: 1.15;
    color: #14532d;
}

.notfound-text {
    max-width: 32rem;
    margin: 1rem auto 0;
    font-size: 1rem;
    line-height: 1.7;
    color: #4b5563;
}

.notfound-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.75rem;
    margin-top: 1.75rem;
}

.notfound-hint {
    margin: 1.25rem 0 0;
    font-size: 0.875rem;
    color: #6b7280;
}

@media (max-width: 640px) {
    .notfound-card {
        padding: 2rem 1.25rem;
    }
}
</style>
