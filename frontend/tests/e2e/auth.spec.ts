import { expect, test } from '@playwright/test'
import { admin, mockAuth, mockCms, regularUser, signIn } from './helpers'

test('signs in with a users account and reaches the portfolio', async ({ page }) => {
    await mockCms(page)
    await mockAuth(page, admin)
    await signIn(page)

    await expect(page).toHaveURL('/')
    await expect(page.getByRole('heading', { name: 'Alex Martin' })).toBeVisible()
    // Admin access is available from the consistent navbar (not a hero-only button).
    await expect(page.getByRole('link', { name: 'Contenu du site' })).toBeVisible()
})

test('shows an inline error when credentials are rejected', async ({ page }) => {
    await mockAuth(page, admin, 400)
    await signIn(page)

    await expect(page).toHaveURL(/\/login(\?|$)/)
    await expect(page.getByText('E-mail ou mot de passe invalide.')).toBeVisible()
})

test('refuses a blocked account', async ({ page }) => {
    await mockAuth(page, { ...admin, blocked: true })
    await signIn(page)

    await expect(page.getByText('Ce compte est bloqué. Contactez un administrateur.')).toBeVisible()
    await expect(page).toHaveURL(/\/login(\?|$)/)
})

test('redirects anonymous visitors to the sign-in page', async ({ page }) => {
    await page.goto('/users')
    await expect(page).toHaveURL(/\/login(\?|$)/)
    await expect(page.getByRole('heading', { name: 'Connexion' })).toBeVisible()
})

test('shows the public portfolio to anonymous visitors', async ({ page }) => {
    await mockCms(page)
    await page.goto('/')

    await expect(page.getByRole('heading', { name: 'Alex Martin' })).toBeVisible()
    await expect(page.getByRole('button', { name: /Sign in|Se connecter/ })).toBeVisible()
})

test('denies the users page to a non-admin account', async ({ page }) => {
    await mockCms(page)
    await mockAuth(page, regularUser)
    await signIn(page, 'alice@example.com')
    await expect(page).toHaveURL('/')

    await page.goto('/users')
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('heading', { name: 'Alex Martin' })).toBeVisible()
})

test('keeps account creation disabled on the sign-in form', async ({ page }) => {
    await page.goto('/login')
    await expect(page.getByRole('link', { name: /Créer un compte|Create account/ })).toHaveCount(0)

    await page.goto('/register')
    await expect(page).toHaveURL(/\/login(\?|$)/)
})

test('logs out and keeps the public portfolio reachable', async ({ page }) => {
    await mockCms(page)
    await mockAuth(page, admin)
    await signIn(page)
    await page.waitForURL('/')

    await page.goto('/settings/username')
    await page.getByRole('button', { name: 'Menu utilisateur : Admin' }).click()
    await page.getByRole('menuitem', { name: 'Se déconnecter' }).click()

    await expect(page).toHaveURL(/\/login(\?|$)/)
    await page.goto('/')
    await expect(page).toHaveURL('/')
    await expect(page.getByRole('heading', { name: 'Alex Martin' })).toBeVisible()
})
