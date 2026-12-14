<template>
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
            {{ t('portfolio.education.title') }}
        </h2>
        <div class="formation-list">
            <div
                v-for="item in education"
                :key="item.id"
                class="formation-row">
                <div class="tl-date">
                    <span class="tl-date-tag">{{ item.period }}</span>
                </div>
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
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Education } from '@/features/cms/types'

const { t } = useI18n()

defineProps<{
    education: Education[]
}>()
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
.formation-desc {
    font-size: 12.5px;
    color: #4b5563;
    line-height: 1.5;
    padding-left: 16px;
    border-left: 1px solid #d1d5db;
}
@media (max-width: 768px) {
    .formation-row {
        grid-template-columns: 1fr;
        gap: 8px;
    }
    .tl-marker-col {
        display: none;
    }
    .formation-desc {
        padding-left: 0;
        border-left: none;
    }
}
</style>
