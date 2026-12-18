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
.formation-list {
    display: flex;
    flex-direction: column;
}
.formation-row {
    display: grid;
    grid-template-columns: 130px var(--p-space-6) 1fr 1.2fr;
    gap: var(--p-space-4);
    align-items: start;
    padding: 10px 0;
    border-bottom: 1px solid var(--p-app-accent-border);
}
.formation-row:last-child {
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
.formation-desc {
    font-size: 12.5px;
    color: var(--p-app-on-surface-muted);
    line-height: 1.5;
    padding-left: var(--p-space-4);
    border-left: 1px solid var(--p-app-accent-border);
}
@media (max-width: 768px) {
    .formation-row {
        grid-template-columns: 1fr;
        gap: var(--p-space-2);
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
