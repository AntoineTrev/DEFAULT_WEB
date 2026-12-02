import './styles.scss'
import 'primeicons/primeicons.css'
import 'primeflex/primeflex.css'
import '@fortawesome/fontawesome-free/css/all.min.css'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { PiniaColada } from '@pinia/colada'
import PrimeVue from 'primevue/config'
import Aura from '@primeuix/themes/aura'
import { definePreset } from '@primeuix/themes'
import ToastService from 'primevue/toastservice'
import VueTippy, { directive as vTooltip } from 'vue-tippy'
import App from './App.vue'
import { i18n } from '@/i18n'
import { router } from '@/router'
import { loadUmami } from './umami'

const Green = definePreset(Aura, {
    semantic: {
        primary: {
            50: '#F0FDF4',
            100: '#DCFCE7',
            200: '#BBF7D0',
            300: '#86EFAC',
            400: '#4ADE80',
            500: '#16A34A',
            600: '#15803D',
            700: '#166534',
            800: '#14532D',
            900: '#0F3D22',
            950: '#052E16',
        },
    },
})

const app = createApp(App)
app.use(createPinia())
app.use(PiniaColada)
app.use(PrimeVue, {
    theme: {
        preset: Green,
        options: { darkModeSelector: '.dark-mode' },
    },
})
app.use(ToastService)
app.use(VueTippy)
app.directive('tooltip', vTooltip)
app.use(i18n)
app.use(router)
loadUmami()
app.mount('#app')
