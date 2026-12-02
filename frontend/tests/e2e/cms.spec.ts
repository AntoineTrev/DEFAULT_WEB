import { expect, test } from '@playwright/test'
import { admin, mockAuth, mockCms, regularUser, signIn } from './helpers'

test('renders the portfolio content published in PocketBase', async ({ page }) => {
    await mockCms(page)
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Alex Martin' })).toBeVisible()
    await expect(page.getByText('Vue.js', { exact: true }).first()).toBeVisible()
    await expect(page.getByText('Frontend', { exact: true })).toBeVisible()
    await expect(page.getByText('Interfaces réactives')).toBeVisible()
    await expect(page.getByText('Indépendant', { exact: true })).toBeVisible()
    await expect(page.getByText('IUT Informatique', { exact: true })).toBeVisible()
})

test('sends the contact form to the messages collection', async ({ page }) => {
    await mockCms(page)
    await page.route('**/api/collections/messages/records', route => {
        if (route.request().method() !== 'POST') return route.continue()
        return route.fulfill({
            status: 200,
            json: {
                id: 'm-1',
                ...route.request().postDataJSON(),
                read: false,
                created: '2026-01-01T00:00:00.000Z',
                updated: '2026-01-01T00:00:00.000Z',
            },
        })
    })
    await page.goto('/')

    await page.locator('#c-name').fill('Alice')
    await page.locator('#c-email').fill('alice@example.com')
    await page.locator('#c-message').fill('Bonjour Alex !')
    const request = page.waitForRequest(
        req => req.url().includes('/api/collections/messages/records') && req.method() === 'POST',
    )
    await page.getByRole('button', { name: 'Envoyer' }).click()

    expect((await request).postDataJSON()).toMatchObject({
        name: 'Alice',
        email: 'alice@example.com',
        message: 'Bonjour Alex !',
        read: false,
    })
    await expect(page.getByText('Merci ! Votre message a bien été envoyé.')).toBeVisible()
})

test('lets an administrator manage the published content', async ({ page }) => {
    await mockCms(page)
    await mockAuth(page, admin)
    await signIn(page)
    await page.waitForURL('/')
    await page.goto('/admin')

    await expect(page.getByRole('heading', { name: 'Administration' })).toBeVisible()
    await expect(page.getByText('Messages reçus', { exact: true })).toBeVisible()

    await page.getByRole('button', { name: 'Contenu', exact: true }).click()
    await expect(page.getByRole('cell', { name: 'Frontend', exact: true })).toBeVisible()

    await page.getByRole('button', { name: 'Modifier Frontend' }).click()
    const dialog = page.getByRole('dialog')
    await expect(dialog.getByText('Modifier une compétence')).toBeVisible()
    await expect(dialog.getByRole('spinbutton').first()).toHaveValue('90')
})

test('denies the CMS to a non-admin account', async ({ page }) => {
    await mockCms(page)
    await mockAuth(page, regularUser)
    await signIn(page, 'alice@example.com')
    await page.waitForURL('/')

    await page.goto('/admin')
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('heading', { name: 'Alex Martin' })).toBeVisible()
})
