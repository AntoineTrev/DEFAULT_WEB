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
.skills-chips {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 24px;
}
.skill-chip {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: #e8f5e9;
    color: #14532d;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 9999px;
    font-size: 14px;
}
.chip-icon {
    color: #15803d;
}
.skills-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}
:deep(.skill-card.p-card) {
    border-radius: 16px;
    box-shadow: 0 4px 14px rgba(21, 128, 61, 0.08);
    border: none;
    transition: box-shadow 200ms ease;
}
:deep(.skill-card.p-card:hover) {
    box-shadow: 0 6px 20px rgba(21, 128, 61, 0.15);
}
:deep(.skill-card .p-card-body),
:deep(.skill-card .p-card-content) {
    padding: 16px;
}
.skill-card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 12px;
}
.skill-card-title-wrap {
    display: flex;
    align-items: center;
    gap: 8px;
}
.skill-card-icon {
    color: #15803d;
    font-size: 20px;
}
.skill-card-title {
    font-weight: 700;
    font-size: 18px;
    color: #14532d;
}
:deep(.skill-tag.p-tag) {
    background: #e8f5e9;
    color: #15803d;
    font-size: 12px;
    border-radius: 9999px;
    padding: 4px 10px;
}
.skill-list {
    list-style: disc;
    padding-left: 20px;
    margin: 0 0 14px;
    color: #374151;
    font-size: 13px;
    line-height: 1.7;
}
.skill-list li::marker {
    color: #15803d;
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
    color: #374151;
}
.skill-level-value {
    font-weight: 600;
    color: #1f2937;
}
:deep(.skill-progress.p-progressbar) {
    height: 8px;
    border-radius: 9999px;
    background: #e5e7eb;
}
:deep(.skill-progress .p-progressbar-value) {
    background: linear-gradient(90deg, #16a34a, #15803d);
    border-radius: 9999px;
}
@media (max-width: 768px) {
    .skills-grid {
        grid-template-columns: 1fr;
    }
}
</style>
