import { describe, expect, it } from 'vite-plus/test'
import {
    clampLevel,
    formatLines,
    formatTags,
    hasContactErrors,
    initials,
    parseLines,
    parseTags,
    sortByOrder,
    validateContactInput,
} from './content'

describe('validateContactInput', () => {
    it('accepts a complete message', () => {
        const errors = validateContactInput({
            name: 'Alex',
            email: 'alex@example.com',
            message: 'Bonjour !',
        })
        expect(errors).toEqual({})
        expect(hasContactErrors(errors)).toBe(false)
    })

    it('requires every field', () => {
        const errors = validateContactInput({ name: ' ', email: '', message: '' })
        expect(errors.name?.key).toBe('portfolio.contact.errors.nameRequired')
        expect(errors.email?.key).toBe('portfolio.contact.errors.emailRequired')
        expect(errors.message?.key).toBe('portfolio.contact.errors.messageRequired')
    })

    it('rejects malformed emails', () => {
        const errors = validateContactInput({ name: 'Alex', email: 'nope', message: 'Bonjour' })
        expect(errors.email?.key).toBe('portfolio.contact.errors.emailInvalid')
    })

    it('rejects values longer than the PocketBase fields', () => {
        const errors = validateContactInput({
            name: 'a'.repeat(121),
            email: 'alex@example.com',
            message: 'm'.repeat(5001),
        })
        expect(errors.name?.key).toBe('portfolio.contact.errors.nameTooLong')
        expect(errors.name?.params?.max).toBe(120)
        expect(errors.message?.key).toBe('portfolio.contact.errors.messageTooLong')
        expect(errors.message?.params?.max).toBe(5000)
    })
})

describe('content helpers', () => {
    it('parses and formats newline lists without empty entries', () => {
        expect(parseLines('  un \n\n deux\r\ntrois ')).toEqual(['un', 'deux', 'trois'])
        expect(parseLines(null)).toEqual([])
        expect(formatLines(['un', 'deux'])).toBe('un\ndeux')
        expect(formatLines(null)).toBe('')
    })

    it('parses and formats comma separated tags', () => {
        expect(parseTags('Vue.js, TypeScript, , Tailwind CSS')).toEqual(['Vue.js', 'TypeScript', 'Tailwind CSS'])
        expect(formatTags(['Vue.js', 'TypeScript'])).toBe('Vue.js, TypeScript')
    })

    it('clamps progress levels', () => {
        expect(clampLevel(-10)).toBe(0)
        expect(clampLevel(42.6)).toBe(43)
        expect(clampLevel(120)).toBe(100)
        expect(clampLevel(undefined)).toBe(0)
    })

    it('sorts content by its explicit order', () => {
        expect(sortByOrder([{ sort: 3 }, { sort: 1 }, { sort: 2 }])).toEqual([{ sort: 1 }, { sort: 2 }, { sort: 3 }])
    })

    it('builds initials for the avatar fallback', () => {
        expect(initials('Alex Martin')).toBe('AM')
        expect(initials('')).toBe('?')
    })
})
