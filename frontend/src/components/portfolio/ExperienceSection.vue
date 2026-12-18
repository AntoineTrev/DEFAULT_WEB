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
.timeline-list {
    display: flex;
    flex-direction: column;
}
.timeline-row {
    display: grid;
    grid-template-columns: 130px var(--p-space-6) 1.2fr 1.6fr auto;
    gap: var(--p-space-4);
    align-items: start;
    padding: 10px 0;
    border-bottom: 1px solid var(--p-app-accent-border);
}
.timeline-row:last-child {
    border-bottom: none;
}
.tl-date-tag {
    display: inline-block;
    background: var(--p-app-surface-muted);
    color: var(--p-app-on-surface);
    font-size: 13px;
    font-weight: 600;
    padding: var(--p-space-1) 10px;
    border-radius: var(--p-radius-full);
}
.tl-marker-col {
    display: flex;
    justify-content: center;
    padding-top: var(--p-space-1);
}
.tl-dot {
    width: var(--p-space-3);
    height: var(--p-space-3);
    background: var(--p-app-accent);
    border-radius: 50%;
    box-shadow: 0 0 0 var(--p-space-1) var(--p-app-accent-border);
    display: block;
}
.tl-role {
    font-weight: 700;
    font-size: 14px;
    color: var(--p-app-on-surface);
}
.tl-company {
    font-size: 13px;
    color: var(--p-app-accent);
    margin-top: 2px;
}
.tl-desc {
    font-size: 12.5px;
    color: var(--p-app-on-surface-muted);
    line-height: 1.5;
}
.tl-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.tl-tag {
    background: var(--p-app-surface-muted);
    color: var(--p-app-on-surface);
    font-size: var(--p-font-size-xs);
    padding: var(--p-space-1) var(--p-space-2);
    border-radius: var(--p-radius-full);
}
@media (max-width: 768px) {
    .timeline-row {
        grid-template-columns: 1fr;
        gap: var(--p-space-2);
    }
    .tl-marker-col {
        display: none;
    }
}
</style>
