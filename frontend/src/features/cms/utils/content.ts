import type { ContactInput } from '../types'

export type ContactErrors = Partial<Record<keyof ContactInput, string>>

export const CONTACT_LIMITS = {
    name: 120,
    email: 254,
    message: 5000,
} as const

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export type ContactErrorKey =
    | 'portfolio.contact.errors.nameRequired'
    | 'portfolio.contact.errors.nameTooLong'
    | 'portfolio.contact.errors.emailRequired'
    | 'portfolio.contact.errors.emailInvalid'
    | 'portfolio.contact.errors.emailTooLong'
    | 'portfolio.contact.errors.messageRequired'
    | 'portfolio.contact.errors.messageTooLong'

export interface ContactError {
    key: ContactErrorKey
    params?: Record<string, number>
}

export type ContactErrorMap = Partial<Record<keyof ContactInput, ContactError>>

export function validateContactInput(input: ContactInput): ContactErrorMap {
    const errors: ContactErrorMap = {}
    const name = input.name.trim()
    const email = input.email.trim()
    const message = input.message.trim()

    if (!name) errors.name = { key: 'portfolio.contact.errors.nameRequired' }
    else if (name.length > CONTACT_LIMITS.name)
        errors.name = { key: 'portfolio.contact.errors.nameTooLong', params: { max: CONTACT_LIMITS.name } }

    if (!email) errors.email = { key: 'portfolio.contact.errors.emailRequired' }
    else if (!EMAIL_RE.test(email)) errors.email = { key: 'portfolio.contact.errors.emailInvalid' }
    else if (email.length > CONTACT_LIMITS.email)
        errors.email = { key: 'portfolio.contact.errors.emailTooLong', params: { max: CONTACT_LIMITS.email } }

    if (!message) errors.message = { key: 'portfolio.contact.errors.messageRequired' }
    else if (message.length > CONTACT_LIMITS.message)
        errors.message = { key: 'portfolio.contact.errors.messageTooLong', params: { max: CONTACT_LIMITS.message } }

    return errors
}

export function hasContactErrors(errors: ContactErrorMap): boolean {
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
