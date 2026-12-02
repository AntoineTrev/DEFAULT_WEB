export interface CmsRecord {
    id: string
    created: string
    updated: string
    collectionId?: string
    collectionName?: string
}

export interface Profile extends CmsRecord {
    greeting: string
    displayName: string
    tagline: string
    bio: string
    photo: string
    photoUrl: string
    email: string
    location: string
    availability: string
    cvUrl: string
    github: string
    linkedin: string
    twitter: string
    yearsExperience: number
    projectsCount: number
}

export interface Technology extends CmsRecord {
    name: string
    icon: string
    sort: number
    visible: boolean
}

export interface Skill extends CmsRecord {
    title: string
    icon: string
    badge: string
    level: number
    bullets: string[] | null
    sort: number
    visible: boolean
}

export interface Experience extends CmsRecord {
    period: string
    role: string
    company: string
    description: string
    tags: string[] | null
    sort: number
    visible: boolean
}

export interface Education extends CmsRecord {
    period: string
    school: string
    degree: string
    description: string
    sort: number
    visible: boolean
}

export interface ContactMessage extends CmsRecord {
    name: string
    email: string
    message: string
    read: boolean
}

export interface ContactInput {
    name: string
    email: string
    message: string
}

export type ContentCollection = 'technologies' | 'skills' | 'experiences' | 'education'
export type CmsCollection = ContentCollection | 'profile' | 'messages'
export type ContentRecord = Technology | Skill | Experience | Education
