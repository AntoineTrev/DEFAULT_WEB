<template>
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
            {{ t('portfolio.experience.title') }}
        </h2>
        <div class="timeline-list">
            <div
                v-for="experience in experiences"
                :key="experience.id"
                class="timeline-row">
                <div class="tl-date">
                    <span class="tl-date-tag">{{ experience.period }}</span>
                </div>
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
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import type { Experience } from '@/features/cms/types'

const { t } = useI18n()

defineProps<{
    experiences: Experience[]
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
@media (max-width: 768px) {
    .timeline-row {
        grid-template-columns: 1fr;
        gap: 8px;
    }
    .tl-marker-col {
        display: none;
    }
}
</style>
