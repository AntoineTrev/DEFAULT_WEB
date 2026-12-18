<template>
    <section
        id="skills"
        class="section-block"
        aria-labelledby="skills-title">
        <h2
            id="skills-title"
            class="section-title">
            <i
                class="fa-solid fa-code section-title-icon"
                aria-hidden="true" />
            {{ t('portfolio.skills.title') }}
        </h2>
        <div class="skills-chips">
            <span
                v-for="tech in technologies"
                :key="tech.id"
                class="skill-chip">
                <i
                    :class="[tech.icon || 'fa-solid fa-code', 'chip-icon']"
                    aria-hidden="true" />
                {{ tech.name }}
            </span>
        </div>
        <div class="skills-grid">
            <Card
                v-for="skill in skills"
                :key="skill.id"
                class="skill-card">
                <template #content>
                    <div class="skill-card-header">
                        <div class="skill-card-title-wrap">
                            <i
                                :class="[skill.icon || 'fa-solid fa-code', 'skill-card-icon']"
                                aria-hidden="true" />
                            <span class="skill-card-title">{{ skill.title }}</span>
                        </div>
                        <Tag
                            v-if="skill.badge"
                            :value="skill.badge"
                            class="skill-tag" />
                    </div>
                    <ul class="skill-list">
                        <li
                            v-for="(bullet, index) in skill.bullets ?? []"
                            :key="index">
                            {{ bullet }}
                        </li>
                    </ul>
                    <div class="skill-level-row">
                        <span class="skill-level-label">{{ t('portfolio.skills.level') }}</span>
                        <span class="skill-level-value">{{ skill.level }} %</span>
                    </div>
                    <ProgressBar
                        :value="skill.level"
                        :show-value="false"
                        class="skill-progress" />
                </template>
            </Card>
        </div>
    </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import Card from 'primevue/card'
import ProgressBar from 'primevue/progressbar'
import Tag from 'primevue/tag'
import type { Skill, Technology } from '@/features/cms/types'

const { t } = useI18n()

defineProps<{
    skills: Skill[]
    technologies: Technology[]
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
.skills-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: var(--p-space-6);
}
.skill-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--p-app-surface-muted);
    color: var(--p-app-on-surface);
    font-weight: 500;
    padding: var(--p-space-2) var(--p-space-4);
    border-radius: var(--p-radius-full);
    font-size: 14px;
}
.chip-icon {
    color: var(--p-app-accent);
}
.skills-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: var(--p-space-5);
}
:deep(.skill-card.p-card) {
    border-radius: var(--p-radius-lg);
    box-shadow: 0 var(--p-space-1) 14px rgba(62, 146, 114, 0.08);
    border: none;
    transition: box-shadow 200ms ease;
}
:deep(.skill-card.p-card:hover) {
    box-shadow: 0 6px var(--p-space-5) rgba(62, 146, 114, 0.15);
}
:deep(.skill-card .p-card-body),
:deep(.skill-card .p-card-content) {
    padding: var(--p-space-4);
}
.skill-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: var(--p-space-3);
}
.skill-card-title-wrap {
    display: flex;
    align-items: center;
    gap: var(--p-space-2);
}
.skill-card-icon {
    color: var(--p-app-accent);
    font-size: var(--p-font-size-lg);
}
.skill-card-title {
    font-weight: 700;
    font-size: 18px;
    color: var(--p-app-on-surface);
}
:deep(.skill-tag.p-tag) {
    background: var(--p-app-surface-muted);
    color: var(--p-app-accent);
    font-size: var(--p-font-size-xs);
    border-radius: var(--p-radius-full);
    padding: var(--p-space-1) 10px;
}
.skill-list {
    list-style: disc;
    padding-left: var(--p-space-5);
    margin: 0 0 14px;
    color: var(--p-app-on-surface-muted);
    font-size: 13px;
    line-height: 1.7;
}
.skill-list li::marker {
    color: var(--p-app-accent);
}
.skill-level-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 6px;
    font-size: 13px;
}
.skill-level-label {
    font-weight: 500;
    color: var(--p-app-on-surface-muted);
}
.skill-level-value {
    font-weight: 600;
    color: var(--p-app-on-surface);
}
:deep(.skill-progress.p-progressbar) {
    height: var(--p-space-2);
    border-radius: var(--p-radius-full);
    background: var(--p-app-accent-border);
}
:deep(.skill-progress .p-progressbar-value) {
    background: linear-gradient(90deg, var(--p-palette-montagne-2), var(--p-palette-foret-1));
    border-radius: var(--p-radius-full);
}
@media (max-width: 768px) {
    .skills-grid {
        grid-template-columns: 1fr;
    }
}
</style>
