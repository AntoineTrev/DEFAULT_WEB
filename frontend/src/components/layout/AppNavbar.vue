<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import Button from 'primevue/button'
import Menu from 'primevue/menu'
import type { MenuItem } from 'primevue/menuitem'
import Select from 'primevue/select'
import ReleaseNotesModal from '@/components/common/ReleaseNotesModal.vue'
import { useAuthStore } from '@/features/auth/stores/auth'
import { LOCALE_OPTIONS, useLocaleStore } from '@/stores/locale'
import { DARK_THEME, useThemeStore } from '@/stores/theme'

const { t } = useI18n()
const router = useRouter()
const route = useRoute()
const auth = useAuthStore()
const localeStore = useLocaleStore()
const themeStore = useThemeStore()

const menu = ref<InstanceType<typeof Menu>>()
const releaseModal = ref<InstanceType<typeof ReleaseNotesModal>>()

const displayName = computed(() => auth.user?.name ?? '')
const isDark = computed(() => themeStore.theme === DARK_THEME)
const isLoginPage = computed(() => route.path === '/login')
const isAdmin = computed(() => auth.user?.role === 'admin')

const menuItems = computed<MenuItem[]>(() => {
    const items: MenuItem[] = []
    if (isAdmin.value) {
        items.push(
            {
                label: t('nav.cms'),
                icon: 'fa-solid fa-pen-to-square',
                command: () => router.push({ path: '/admin' }),
            },
            { label: t('nav.users'), icon: 'fa-solid fa-users', command: () => router.push({ path: '/users' }) },
            { separator: true },
        )
    }
    items.push(
        {
            label: t('nav.changePassword'),
            icon: 'fa-solid fa-key',
            command: () => router.push({ path: '/settings/password' }),
        },
        {
            label: t('nav.changeEmail'),
            icon: 'fa-solid fa-envelope',
            command: () => router.push({ path: '/settings/email' }),
        },
        {
            label: t('nav.changeName'),
            icon: 'fa-solid fa-user-pen',
            command: () => router.push({ path: '/settings/username' }),
        },
        { separator: true },
        { label: t('nav.logout'), icon: 'fa-solid fa-right-from-bracket', command: logout },
    )
    return items
})

function toggleMenu(event: Event): void {
    menu.value?.toggle(event)
}

function logout(): void {
    auth.logout()
    router.push({ path: '/login' })
}
</script>

<template>
    <header class="app-navbar">
        <div class="app-navbar__inner flex flex-wrap align-items-center justify-content-between gap-2 px-3 sm:px-6">
            <RouterLink
                to="/"
                class="app-navbar__brand"
                :aria-label="t('nav.home')">
                <i
                    class="fa-solid fa-code"
                    aria-hidden="true" />
                <span>Antoine Trevel</span>
            </RouterLink>

            <nav
                class="app-navbar__actions flex align-items-center gap-2"
                :aria-label="t('nav.navigation')">
                <RouterLink
                    v-if="isAdmin"
                    to="/admin"
                    class="app-navbar__link hidden md:inline-flex">
                    {{ t('nav.cms') }}
                </RouterLink>
                <RouterLink
                    v-if="isAdmin"
                    to="/users"
                    class="app-navbar__link hidden md:inline-flex">
                    {{ t('nav.users') }}
                </RouterLink>

                <Select
                    :model-value="localeStore.locale"
                    :options="LOCALE_OPTIONS"
                    option-label="label"
                    option-value="value"
                    checkmark
                    class="app-navbar__language"
                    :aria-label="t('nav.language')"
                    :title="t('nav.language')"
                    @update:model-value="localeStore.setLocale" />

                <Button
                    type="button"
                    severity="secondary"
                    text
                    rounded
                    class="app-navbar__icon"
                    :aria-label="isDark ? t('nav.themeLight') : t('nav.themeDark')"
                    :title="isDark ? t('nav.themeLight') : t('nav.themeDark')"
                    @click="themeStore.toggleTheme">
                    <i
                        :class="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
                        aria-hidden="true" />
                </Button>

                <Button
                    type="button"
                    severity="secondary"
                    text
                    rounded
                    class="app-navbar__icon"
                    :aria-label="t('releases.show')"
                    :title="t('releases.show')"
                    @click="releaseModal?.open()">
                    <i
                        class="fa-solid fa-book"
                        aria-hidden="true" />
                </Button>
                <ReleaseNotesModal ref="releaseModal" />

                <template v-if="auth.isAuthenticated">
                    <Button
                        type="button"
                        severity="secondary"
                        text
                        class="app-navbar__user"
                        :aria-label="t('nav.userMenu', { name: displayName })"
                        :title="t('nav.userMenu', { name: displayName })"
                        @click="toggleMenu">
                        <i
                            class="fa-solid fa-user"
                            aria-hidden="true" />
                        <span class="app-navbar__username hidden md:inline-flex">{{ displayName }}</span>
                        <i
                            class="fa-solid fa-chevron-down"
                            aria-hidden="true" />
                    </Button>
                    <Menu
                        ref="menu"
                        :model="menuItems"
                        popup />
                </template>
                <Button
                    v-else-if="!isLoginPage"
                    type="button"
                    severity="secondary"
                    text
                    rounded
                    class="app-navbar__icon"
                    :aria-label="t('nav.login')"
                    :title="t('nav.login')"
                    @click="router.push({ path: '/login' })">
                    <i
                        class="fa-solid fa-right-to-bracket"
                        aria-hidden="true" />
                </Button>
            </nav>
        </div>
    </header>
</template>

<style scoped lang="scss">
.app-navbar {
    position: sticky;
    top: 0;
    z-index: 20;
    border-bottom: 1px solid var(--p-content-border-color);
    background: var(--p-content-background);
    color: var(--p-text-color);
}

.app-navbar__inner {
    max-width: 72rem;
    min-height: 3.5rem;
    margin: 0 auto;
}

.app-navbar__brand {
    display: inline-flex;
    align-items: center;
    gap: var(--p-space-2);
    color: var(--p-primary-color);
    font-size: 1.125rem;
    font-weight: 600;
    text-decoration: none;
}

.app-navbar__link {
    color: var(--p-text-color);
    text-decoration: none;

    &:hover {
        color: var(--p-primary-color);
    }
}

.app-navbar__language {
    width: 4.5rem;
}

.app-navbar__user {
    display: inline-flex;
    align-items: center;
    gap: var(--p-space-2);
}

.app-navbar__username {
    max-width: 12rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
