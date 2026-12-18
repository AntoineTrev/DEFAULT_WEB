<template>
    <div class="portfolio-page">
        <div class="portfolio-shell">
            <HeroSection
                :profile="profile"
                :photo="photo"
                :avatar-label="avatarLabel"
                @view-cv="scrollToSection('skills')"
                @download-cv="openCv"
                @contact="scrollToContact" />

            <SectionDivider icon="fa-solid fa-mountain" />
            <SkillsSection
                :skills="skills"
                :technologies="technologies" />

            <SectionDivider icon="fa-solid fa-tree" />
            <ExperienceSection :experiences="experiences" />

            <SectionDivider icon="fa-solid fa-graduation-cap" />
            <EducationSection :education="education" />

            <SectionDivider icon="fa-solid fa-heart" />
            <InterestsSection />

            <SectionDivider icon="fa-solid fa-leaf" />
            <ContactSection :profile="profile" />

            <PortfolioFooterArt />
        </div>
    </div>
</template>

<script setup lang="ts">
import { computed, watchEffect } from 'vue'
import { usePortfolioContent } from '@/features/cms/composables/usePortfolioContent'
import { profilePhotoUrl } from '@/features/cms/services/cms.service'
import { initials } from '@/features/cms/utils/content'
import ContactSection from '@/components/portfolio/ContactSection.vue'
import EducationSection from '@/components/portfolio/EducationSection.vue'
import ExperienceSection from '@/components/portfolio/ExperienceSection.vue'
import HeroSection from '@/components/portfolio/HeroSection.vue'
import InterestsSection from '@/components/portfolio/InterestsSection.vue'
import PortfolioFooterArt from '@/components/portfolio/PortfolioFooterArt.vue'
import SectionDivider from '@/components/portfolio/SectionDivider.vue'
import SkillsSection from '@/components/portfolio/SkillsSection.vue'

const { profile, technologies, skills, experiences, education } = usePortfolioContent()

const photo = computed(() => profilePhotoUrl(profile.value))
const avatarLabel = computed(() => initials(profile.value.displayName))

watchEffect(() => {
    document.title = profile.value.displayName || 'Antoine Trevel'
})

function scrollToContact() {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
}

function scrollToSection(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

function openCv() {
    if (profile.value.cvUrl) window.open(profile.value.cvUrl, '_blank', 'noopener,noreferrer')
}
</script>

<style scoped>
.portfolio-page {
    min-height: 100vh;
    background: linear-gradient(180deg, var(--p-app-page) 0%, var(--p-app-page) 40%, var(--p-app-page-end) 100%);
    padding: var(--p-space-6) var(--p-space-4) 40px;
}
.portfolio-shell {
    --footer-art-height: min(320px, calc((100vw - var(--p-space-6) - var(--p-space-6)) / 3));

    position: relative;
    max-width: 960px;
    margin: 0 auto;
    background: var(--p-app-surface);
    border-radius: var(--p-radius-xl);
    box-shadow: 0 var(--p-space-1) 14px rgba(62, 146, 114, 0.08);
    padding: 0 var(--p-space-6) var(--footer-art-height);
    overflow: hidden;
}
@media (max-width: 480px) {
    .portfolio-shell {
        padding: 0 var(--p-space-4) var(--footer-art-height);
    }
}
</style>
