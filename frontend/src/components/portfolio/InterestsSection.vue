<template>
    <section
        id="interests"
        class="section-block"
        aria-labelledby="interests-title">
        <h2
            id="interests-title"
            class="section-title">
            <i
                class="fa-solid fa-heart section-title-icon"
                aria-hidden="true" />
            {{ t('portfolio.interests.title') }}
        </h2>
        <div class="interests-grid">
            <div
                v-for="interest in interests"
                :key="interest.key"
                class="interest-item">
                <i
                    :class="interest.icon"
                    aria-hidden="true" />
                <span>{{ t(`portfolio.interests.items.${interest.key}`) }}</span>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const interests = [
    { key: 'basketball', icon: 'fa-solid fa-basketball' },
    { key: 'it', icon: 'fa-solid fa-laptop-code' },
    { key: 'trekking', icon: 'fa-solid fa-person-hiking' },
    { key: 'boardGames', icon: 'fa-solid fa-chess-board' },
    { key: 'movies', icon: 'fa-solid fa-film' },
    { key: 'videoGames', icon: 'fa-solid fa-gamepad' },
] as const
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
.interests-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
}
.interest-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px var(--p-space-4);
    border-radius: 14px;
    background: var(--p-app-surface);
    border: 1px solid var(--p-app-surface-border);
    color: var(--p-app-on-surface);
    font-weight: 500;
}
.interest-item i {
    color: var(--p-app-accent);
    font-size: 18px;
    width: var(--p-space-5);
    text-align: center;
}
@media (max-width: 768px) {
    .interests-grid {
        grid-template-columns: 1fr;
    }
}
</style>
