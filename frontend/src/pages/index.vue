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
import { computed } from 'vue'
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
    background: linear-gradient(180deg, #f4faf5 0%, #ffffff 40%, #eef7f0 100%);
    padding: 24px 16px 40px;
}
.portfolio-shell {
    position: relative;
    max-width: 960px;
    margin: 0 auto;
    background: #ffffff;
    border-radius: 24px;
    box-shadow: 0 4px 14px rgba(21, 128, 61, 0.08);
    padding: 0 24px 160px;
    overflow: hidden;
}
@media (max-width: 480px) {
    .portfolio-shell {
        padding: 0 16px 160px;
    }
}
</style>
