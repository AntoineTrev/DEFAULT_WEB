import type { ContentCollection } from './types'

export type ContentFieldType = 'text' | 'textarea' | 'number' | 'checkbox' | 'lines' | 'tags'

export interface ContentField {
    key: string
    label: string
    type: ContentFieldType
    required?: boolean
    min?: number
    max?: number
    placeholder?: string
}

export interface ContentConfig {
    label: string
    singular: string
    primary: string
    hint: string
    fields: ContentField[]
}

// Field definitions drive both the admin table and the shared editor dialog.
// `lines` and `tags` are stored as JSON arrays but edited as text.
export const CONTENT_CONFIG: Record<ContentCollection, ContentConfig> = {
    technologies: {
        label: 'Technologies',
        singular: 'technologie',
        primary: 'name',
        hint: 'Les puces affichées en haut de la section « Mes compétences ».',
        fields: [
            { key: 'name', label: 'Nom', type: 'text', required: true },
            { key: 'icon', label: 'Icône Font Awesome', type: 'text', placeholder: 'fa-brands fa-vuejs' },
            { key: 'sort', label: 'Ordre', type: 'number', min: 0 },
            { key: 'visible', label: 'Visible sur le site', type: 'checkbox' },
        ],
    },
    skills: {
        label: 'Compétences',
        singular: 'compétence',
        primary: 'title',
        hint: 'Les cartes détaillées avec niveau et liste de points.',
        fields: [
            { key: 'title', label: 'Titre', type: 'text', required: true },
            { key: 'icon', label: 'Icône Font Awesome', type: 'text', placeholder: 'fa-solid fa-code' },
            { key: 'badge', label: 'Badge', type: 'text', placeholder: 'Avancé' },
            { key: 'level', label: 'Niveau (0-100)', type: 'number', required: true, min: 0, max: 100 },
            { key: 'bullets', label: 'Points (un par ligne)', type: 'lines' },
            { key: 'sort', label: 'Ordre', type: 'number', min: 0 },
            { key: 'visible', label: 'Visible sur le site', type: 'checkbox' },
        ],
    },
    experiences: {
        label: 'Expériences',
        singular: 'expérience',
        primary: 'role',
        hint: 'La timeline de la section « Expérience ».',
        fields: [
            { key: 'period', label: 'Période', type: 'text', required: true, placeholder: '2023 – Aujourd’hui' },
            { key: 'role', label: 'Poste', type: 'text', required: true },
            { key: 'company', label: 'Entreprise', type: 'text', required: true },
            { key: 'description', label: 'Description', type: 'textarea' },
            { key: 'tags', label: 'Technologies (séparées par des virgules)', type: 'tags' },
            { key: 'sort', label: 'Ordre', type: 'number', min: 0 },
            { key: 'visible', label: 'Visible sur le site', type: 'checkbox' },
        ],
    },
    education: {
        label: 'Formation',
        singular: 'formation',
        primary: 'school',
        hint: 'La timeline de la section « Formation ».',
        fields: [
            { key: 'period', label: 'Période', type: 'text', required: true, placeholder: '2018 – 2020' },
            { key: 'school', label: 'Établissement', type: 'text', required: true },
            { key: 'degree', label: 'Diplôme', type: 'text', required: true },
            { key: 'description', label: 'Description', type: 'textarea' },
            { key: 'sort', label: 'Ordre', type: 'number', min: 0 },
            { key: 'visible', label: 'Visible sur le site', type: 'checkbox' },
        ],
    },
}

export const CONTENT_COLLECTIONS = Object.keys(CONTENT_CONFIG) as ContentCollection[]
