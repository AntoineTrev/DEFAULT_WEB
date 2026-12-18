import Aura from '@primeuix/themes/aura'
import { definePreset } from '@primeuix/themes'

// Single source of truth: these tokens become --p-* CSS variables used by both
// PrimeVue and the hand-written portfolio/auth styles.
const palette = {
    'ciel-blanc': '#FFFFFF',
    'ciel-creme': '#FBF8D0',
    horizon: '#E4EE8C',
    riviere: '#D8F07A',
    'montagne-1': '#79B88A',
    'montagne-2': '#4FA57E',
    'foret-1': '#3E9272',
    'foret-2': '#2F7E68',
    'foret-3': '#236B5E',
    'ombre-1': '#1A5551',
    'ombre-2': '#134240',
    'ombre-3': '#0A2328',
}

export const Foret = definePreset(Aura, {
    semantic: {
        palette,
        primary: {
            50: '#F5F8F6',
            100: '#E6EFE9',
            200: '#D5E5DA',
            300: '{palette.montagne-1}',
            400: '{palette.montagne-2}',
            500: '{palette.foret-1}',
            600: '{palette.foret-2}',
            700: '{palette.foret-3}',
            800: '{palette.ombre-1}',
            900: '{palette.ombre-2}',
            950: '{palette.ombre-3}',
        },
        space: {
            1: '0.25rem',
            2: '0.5rem',
            3: '0.75rem',
            4: '1rem',
            5: '1.25rem',
            6: '1.5rem',
            8: '2rem',
        },
        radius: {
            sm: '3px',
            md: '8px',
            lg: '16px',
            xl: '24px',
            full: '9999px',
        },
        fontSize: {
            xs: '0.75rem',
            sm: '0.875rem',
            base: '1rem',
            lg: '1.25rem',
            xl: '1.5rem',
            '2xl': '2rem',
        },
        // PrimeVue has no dark token for Menu's surface, so alias it here.
        appMenuBackground: '{content.background}',
        // Role tokens: the portfolio keeps its white/cream look in light mode,
        // and flips to the ombre ramp in dark mode so no white surface remains.
        appPage: '{palette.ciel-blanc}',
        appPageEnd: '#F5F8F6',
        appSurface: '{palette.ciel-blanc}',
        appSurfaceMuted: '#F5F8F6',
        appSurfaceBorder: '#E8EFEB',
        appAccentBorder: '#D7E6DC',
        appOnSurface: '{palette.ombre-1}',
        appOnSurfaceMuted: '{palette.foret-3}',
        appAccent: '{palette.foret-1}',
        colorScheme: {
            light: {
                // Aura pairs primary.500 with white; this palette needs 600 to
                // stay above the 4.5:1 contrast threshold on white.
                primary: {
                    color: '{primary.600}',
                    contrastColor: '{palette.ciel-blanc}',
                    hoverColor: '{primary.700}',
                    activeColor: '{primary.800}',
                },
            },
            dark: {
                surface: {
                    0: '{palette.ombre-3}',
                    50: '{palette.ombre-2}',
                    100: '{palette.ombre-1}',
                    200: '{palette.foret-3}',
                    300: '{palette.foret-2}',
                },
                text: {
                    color: '{palette.ciel-creme}',
                    mutedColor: '{palette.montagne-1}',
                },
                content: {
                    background: '{palette.ombre-3}',
                    borderColor: '{palette.foret-3}',
                },
                primary: {
                    50: '{palette.ciel-creme}',
                    100: '{palette.horizon}',
                    200: '{palette.riviere}',
                    color: '{palette.montagne-1}',
                    contrastColor: '{palette.ombre-3}',
                    hoverColor: '{palette.riviere}',
                    activeColor: '{palette.horizon}',
                },
                highlight: { background: '{palette.ombre-1}' },
                formField: { background: '{palette.ombre-2}' },
                overlay: { modal: { background: '{palette.ombre-2}' } },
                appMenuBackground: '{palette.ombre-2}',
                appPage: '{palette.ombre-3}',
                appPageEnd: '{palette.ombre-2}',
                appSurface: '{palette.ombre-2}',
                appSurfaceMuted: '{palette.ombre-1}',
                appSurfaceBorder: '{palette.foret-3}',
                appAccentBorder: '{palette.foret-3}',
                appOnSurface: '{palette.ciel-creme}',
                appOnSurfaceMuted: '{palette.montagne-1}',
                appAccent: '{palette.montagne-1}',
            },
        },
    },
    components: {
        menu: { root: { background: '{appMenuBackground}' } },
    },
})
