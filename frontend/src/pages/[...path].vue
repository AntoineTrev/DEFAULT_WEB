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
    padding: var(--p-space-8) var(--p-space-4) 3rem;
}

.notfound-card {
    width: min(100%, 42rem);
    padding: 2.5rem var(--p-space-8);
    border: 1px solid var(--p-app-accent-border);
    border-radius: var(--p-radius-xl);
    background:
        radial-gradient(circle at top right, rgba(228, 238, 140, 0.45), transparent 35%),
        linear-gradient(180deg, var(--p-app-surface) 0%, var(--p-app-surface) 100%);
    box-shadow: 0 10px 30px rgba(62, 146, 114, 0.08);
    text-align: center;
}

.notfound-code {
    margin: 0;
    font-size: clamp(4rem, 12vw, 7rem);
    line-height: 0.95;
    font-weight: 800;
    letter-spacing: -0.04em;
    color: var(--p-app-accent);
}

.notfound-kicker {
    margin: var(--p-space-4) 0 0;
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--p-app-on-surface-muted);
}

.notfound-title {
    margin: var(--p-space-3) 0 0;
    font-size: clamp(1.6rem, 4vw, 2.4rem);
    line-height: 1.15;
    color: var(--p-app-on-surface);
}

.notfound-text {
    max-width: 32rem;
    margin: var(--p-space-4) auto 0;
    font-size: var(--p-font-size-base);
    line-height: 1.7;
    color: var(--p-app-on-surface-muted);
}

.notfound-actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: var(--p-space-3);
    margin-top: 1.75rem;
}

.notfound-hint {
    margin: var(--p-space-5) 0 0;
    font-size: var(--p-font-size-sm);
    color: var(--p-app-on-surface-muted);
}

@media (max-width: 640px) {
    .notfound-card {
        padding: var(--p-space-8) var(--p-space-5);
    }
}
</style>
