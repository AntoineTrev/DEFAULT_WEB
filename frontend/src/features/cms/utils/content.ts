import type { ContactInput } from '../types'

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

export const CONTACT_LIMITS = {
    name: 120,
    email: 254,
    message: 5000,
} as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactInput(input: ContactInput): ContactErrors {
    const errors: ContactErrors = {}
    const name = input.name.trim()
    const email = input.email.trim()
    const message = input.message.trim()

    if (!name) errors.name = 'Le nom est requis.'
    else if (name.length > CONTACT_LIMITS.name)
        errors.name = `Le nom ne peut pas dépasser ${CONTACT_LIMITS.name} caractères.`

    if (!email) errors.email = "L'email est requis."
    else if (!EMAIL_RE.test(email)) errors.email = "L'email n'est pas valide."
    else if (email.length > CONTACT_LIMITS.email)
        errors.email = `L'email ne peut pas dépasser ${CONTACT_LIMITS.email} caractères.`

    if (!message) errors.message = 'Le message est requis.'
    else if (message.length > CONTACT_LIMITS.message)
        errors.message = `Le message ne peut pas dépasser ${CONTACT_LIMITS.message} caractères.`

    return errors
}

export function hasContactErrors(errors: ContactErrors): boolean {
    return Object.values(errors).some(Boolean)
}

// Admin textareas store one bullet/tag per line; PocketBase JSON fields store arrays.
export function parseLines(value: string | null | undefined): string[] {
    return (value ?? '')
        .split('\n')
        .map(line => line.trim())
        .filter(Boolean)
}

export function formatLines(value: string[] | null | undefined): string {
    return (value ?? []).join('\n')
}

export function parseTags(value: string | null | undefined): string[] {
    return (value ?? '')
        .split(',')
        .map(tag => tag.trim())
        .filter(Boolean)
}

export function formatTags(value: string[] | null | undefined): string {
    return (value ?? []).join(', ')
}

export function clampLevel(value: number | null | undefined): number {
    if (typeof value !== 'number' || Number.isNaN(value)) return 0
    return Math.min(100, Math.max(0, Math.round(value)))
}

export function sortByOrder<T extends { sort?: number | null }>(items: T[]): T[] {
    return [...items].sort((a, b) => (a.sort ?? 0) - (b.sort ?? 0))
}

export function initials(value: string | null | undefined): string {
    return (
        (value ?? '')
            .trim()
            .split(/\s+/)
            .map(part => part[0] ?? '')
            .slice(0, 2)
            .join('')
            .toUpperCase() || '?'
    )
}
