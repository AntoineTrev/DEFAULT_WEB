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
.interests-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
}
.interest-item {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 16px;
    border-radius: 14px;
    background: #f4faf5;
    border: 1px solid #e3efe5;
    color: #14532d;
    font-weight: 500;
}
.interest-item i {
    color: #15803d;
    font-size: 18px;
    width: 20px;
    text-align: center;
}
@media (max-width: 768px) {
    .interests-grid {
        grid-template-columns: 1fr;
    }
}
</style>
