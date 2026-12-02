import { computed } from 'vue'
import { useQuery } from '@pinia/colada'
import {
    DEFAULT_EDUCATION,
    DEFAULT_EXPERIENCES,
    DEFAULT_PROFILE,
    DEFAULT_SKILLS,
    DEFAULT_TECHNOLOGIES,
} from '../defaults'
import { getProfile, listEducation, listExperiences, listSkills, listTechnologies } from '../services/cms.service'

export function usePortfolioContent() {
    const profileQuery = useQuery({
        key: ['cms', 'profile'],
        query: getProfile,
        placeholderData: DEFAULT_PROFILE,
    })
    const technologiesQuery = useQuery({
        key: ['cms', 'technologies'],
        query: () => listTechnologies(true),
        placeholderData: DEFAULT_TECHNOLOGIES,
    })
    const skillsQuery = useQuery({
        key: ['cms', 'skills'],
        query: () => listSkills(true),
        placeholderData: DEFAULT_SKILLS,
    })
    const experiencesQuery = useQuery({
        key: ['cms', 'experiences'],
        query: () => listExperiences(true),
        placeholderData: DEFAULT_EXPERIENCES,
    })
    const educationQuery = useQuery({
        key: ['cms', 'education'],
        query: () => listEducation(true),
        placeholderData: DEFAULT_EDUCATION,
    })

    return {
        profile: computed(() => profileQuery.data.value ?? DEFAULT_PROFILE),
        technologies: computed(() => technologiesQuery.data.value ?? DEFAULT_TECHNOLOGIES),
        skills: computed(() => skillsQuery.data.value ?? DEFAULT_SKILLS),
        experiences: computed(() => experiencesQuery.data.value ?? DEFAULT_EXPERIENCES),
        education: computed(() => educationQuery.data.value ?? DEFAULT_EDUCATION),
        isLoading: computed(
            () =>
                profileQuery.isLoading.value ||
                technologiesQuery.isLoading.value ||
                skillsQuery.isLoading.value ||
                experiencesQuery.isLoading.value ||
                educationQuery.isLoading.value,
        ),
        error: computed(
            () =>
                profileQuery.error.value ??
                technologiesQuery.error.value ??
                skillsQuery.error.value ??
                experiencesQuery.error.value ??
                educationQuery.error.value ??
                null,
        ),
    }
}
