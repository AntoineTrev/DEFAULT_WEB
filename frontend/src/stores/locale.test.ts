import { beforeEach, describe, expect, it } from 'vite-plus/test'
import { createPinia, setActivePinia } from 'pinia'
import { i18n } from '@/i18n'
import { useLocaleStore } from './locale'

describe('locale store', () => {
    beforeEach(() => {
        localStorage.clear()
        document.documentElement.lang = 'fr'
        i18n.global.locale.value = 'fr'
        setActivePinia(createPinia())
    })

    it('uses French by default', () => {
        const store = useLocaleStore()
        expect(store.locale).toBe('fr')
        expect(document.documentElement.lang).toBe('fr')
    })

    it('switches language, i18n locale and html lang', () => {
        const store = useLocaleStore()
        store.setLocale('en')
        expect(store.locale).toBe('en')
        expect(i18n.global.locale.value).toBe('en')
        expect(document.documentElement.lang).toBe('en')
        expect(localStorage.getItem('app.locale')).toBe('en')
    })

    it('restores the stored locale and rejects unknown values', () => {
        localStorage.setItem('app.locale', 'en')
        expect(useLocaleStore().locale).toBe('en')
        useLocaleStore().setLocale('de')
        expect(i18n.global.locale.value).toBe('en')
    })
})
