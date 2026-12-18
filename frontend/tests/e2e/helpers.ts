/// <reference types="node" />
import type { Page } from '@playwright/test'

export interface TestUser {
    id: string
    email: string
    name: string
    role?: string
    verified?: boolean
    blocked?: boolean
    created?: string
    updated?: string
}

export const admin: TestUser = {
    id: 'u-admin',
    name: 'Admin',
    email: 'admin@example.com',
    role: 'admin',
    verified: true,
    blocked: false,
    created: '2026-01-01T00:00:00.000Z',
    updated: '2026-01-01T00:00:00.000Z',
}

export const regularUser: TestUser = {
    id: 'u-user',
    name: 'Alice',
    email: 'alice@example.com',
    role: 'user',
    verified: true,
    blocked: false,
    created: '2026-01-02T00:00:00.000Z',
    updated: '2026-01-02T00:00:00.000Z',
}

export function fakeToken(): string {
    const encode = (value: object) => Buffer.from(JSON.stringify(value)).toString('base64url')
    return `${encode({ alg: 'HS256', typ: 'JWT' })}.${encode({ exp: Math.floor(Date.now() / 1000) + 3600, type: 'auth' })}.signature`
}

export async function mockAuth(page: Page, record: TestUser, loginStatus = 200): Promise<void> {
    const success = { token: fakeToken(), record }
    await page.route('**/api/collections/users/auth-with-password', route =>
        route.fulfill(
            loginStatus === 200
                ? { json: success }
                : { status: loginStatus, json: { code: loginStatus, message: 'Authentication failed.', data: {} } },
        ),
    )
    await page.route('**/api/collections/users/auth-refresh', route => route.fulfill({ json: success }))
}

export async function signIn(page: Page, identity = 'admin@example.com'): Promise<void> {
    await page.goto('/login')
    await page.locator('#identity').fill(identity)
    await page.locator('#password').fill('secret')
    await page.getByRole('button', { name: 'Se connecter' }).click()
}

export const cmsProfile = {
    id: 'p-test',
    greeting: 'Bonjour, je suis',
    displayName: 'Alex Martin',
    tagline: 'Développeur web passionné.',
    bio: 'Biographie de test.',
    photo: '',
    photoUrl: '',
    email: 'contact@example.com',
    location: 'France',
    availability: 'Disponible',
    cvUrl: '',
    github: '',
    linkedin: '',
    twitter: '',
    yearsExperience: 6,
    projectsCount: 24,
    created: '2026-01-01T00:00:00.000Z',
    updated: '2026-01-01T00:00:00.000Z',
}

export const cmsTechnologies = [
    { id: 't-1', name: 'Vue.js', icon: 'fa-brands fa-vuejs', sort: 1, visible: true },
    { id: 't-2', name: 'TypeScript', icon: 'fa-solid fa-code', sort: 2, visible: true },
]

export const cmsSkills = [
    {
        id: 's-1',
        title: 'Frontend',
        icon: 'fa-solid fa-code',
        badge: 'Avancé',
        level: 90,
        bullets: ['Interfaces réactives', 'Composants PrimeVue'],
        sort: 1,
        visible: true,
    },
]

export const cmsExperiences = [
    {
        id: 'e-1',
        period: "2023 – Aujourd'hui",
        role: 'Développeur web',
        company: 'Indépendant',
        description: 'Applications web modernes.',
        tags: ['Vue.js', 'TypeScript'],
        sort: 1,
        visible: true,
    },
]

export const cmsEducation = [
    {
        id: 'd-1',
        period: '2018 – 2020',
        school: 'IUT Informatique',
        degree: 'DUT Informatique',
        description: 'Bases du développement.',
        sort: 1,
        visible: true,
    },
]

const cmsCollections: Record<string, unknown[]> = {
    profile: [cmsProfile],
    technologies: cmsTechnologies,
    skills: cmsSkills,
    experiences: cmsExperiences,
    education: cmsEducation,
    messages: [],
}

// Keeps E2E specs independent from a running PocketBase and from seeded data.
export async function mockCms(page: Page): Promise<void> {
    await page.route('**/api/collections/*/records**', route => {
        if (route.request().method() !== 'GET') return route.continue()
        const url = new URL(route.request().url())
        const name = url.pathname.match(/\/api\/collections\/([^/]+)\/records/)?.[1] ?? ''
        const items = cmsCollections[name]
        if (!items) return route.continue()
        return route.fulfill({
            json: {
                page: 1,
                perPage: 50,
                totalItems: items.length,
                totalPages: 1,
                items,
            },
        })
    })
}
