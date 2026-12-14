import type { ContentCollection } from './types'

export type ContentFieldType = 'text' | 'textarea' | 'number' | 'checkbox' | 'lines' | 'tags'

export interface ContentField {
    key: string
    labelKey: string
    type: ContentFieldType
    required?: boolean
    min?: number
    max?: number
    placeholder?: string
}

export interface ContentConfig {
    labelKey: string
    singularKey: string
    primary: string
    hintKey: string
    fields: ContentField[]
}

// Field definitions drive both the admin table and the shared editor dialog.
// `lines` and `tags` are stored as JSON arrays but edited as text.
export const CONTENT_CONFIG: Record<ContentCollection, ContentConfig> = {
    technologies: {
        labelKey: 'admin.content.technologies.label',
        singularKey: 'admin.content.technologies.singular',
        primary: 'name',
        hintKey: 'admin.content.technologies.hint',
        fields: [
            { key: 'name', labelKey: 'admin.fields.name', type: 'text', required: true },
            { key: 'icon', labelKey: 'admin.fields.icon', type: 'text', placeholder: 'fa-brands fa-vuejs' },
            { key: 'sort', labelKey: 'admin.fields.sort', type: 'number', min: 0 },
            { key: 'visible', labelKey: 'admin.fields.visible', type: 'checkbox' },
        ],
    },
    skills: {
        labelKey: 'admin.content.skills.label',
        singularKey: 'admin.content.skills.singular',
        primary: 'title',
        hintKey: 'admin.content.skills.hint',
        fields: [
            { key: 'title', labelKey: 'admin.fields.title', type: 'text', required: true },
            { key: 'icon', labelKey: 'admin.fields.icon', type: 'text', placeholder: 'fa-solid fa-code' },
            { key: 'badge', labelKey: 'admin.fields.badge', type: 'text', placeholder: 'Avancé' },
            { key: 'level', labelKey: 'admin.fields.level', type: 'number', required: true, min: 0, max: 100 },
            { key: 'bullets', labelKey: 'admin.fields.bullets', type: 'lines' },
            { key: 'sort', labelKey: 'admin.fields.sort', type: 'number', min: 0 },
            { key: 'visible', labelKey: 'admin.fields.visible', type: 'checkbox' },
        ],
    },
    experiences: {
        labelKey: 'admin.content.experiences.label',
        singularKey: 'admin.content.experiences.singular',
        primary: 'role',
        hintKey: 'admin.content.experiences.hint',
        fields: [
            {
                key: 'period',
                labelKey: 'admin.fields.period',
                type: 'text',
                required: true,
                placeholder: '2023 – Aujourd’hui',
            },
            { key: 'role', labelKey: 'admin.fields.role', type: 'text', required: true },
            { key: 'company', labelKey: 'admin.fields.company', type: 'text', required: true },
            { key: 'description', labelKey: 'admin.fields.description', type: 'textarea' },
            { key: 'tags', labelKey: 'admin.fields.tags', type: 'tags' },
            { key: 'sort', labelKey: 'admin.fields.sort', type: 'number', min: 0 },
            { key: 'visible', labelKey: 'admin.fields.visible', type: 'checkbox' },
        ],
    },
    education: {
        labelKey: 'admin.content.education.label',
        singularKey: 'admin.content.education.singular',
        primary: 'school',
        hintKey: 'admin.content.education.hint',
        fields: [
            {
                key: 'period',
                labelKey: 'admin.fields.period',
                type: 'text',
                required: true,
                placeholder: '2018 – 2020',
            },
            { key: 'school', labelKey: 'admin.fields.school', type: 'text', required: true },
            { key: 'degree', labelKey: 'admin.fields.degree', type: 'text', required: true },
            { key: 'description', labelKey: 'admin.fields.description', type: 'textarea' },
            { key: 'sort', labelKey: 'admin.fields.sort', type: 'number', min: 0 },
            { key: 'visible', labelKey: 'admin.fields.visible', type: 'checkbox' },
        ],
    },
}

export const CONTENT_COLLECTIONS = Object.keys(CONTENT_CONFIG) as ContentCollection[]
