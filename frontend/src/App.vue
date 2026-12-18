<template>
    <Toast />
    <AppNavbar />
    <main
        class="app-main"
        :class="{ 'app-main--portfolio': isHome }">
        <RouterView />
    </main>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import Toast from 'primevue/toast'
import { RouterView } from 'vue-router'
import AppNavbar from '@/components/layout/AppNavbar.vue'

const route = useRoute()
const isHome = computed(() => route.path === '/')
</script>

<style scoped>
.app-main {
    padding: var(--p-space-6);
    max-width: 1200px;
    margin: 0 auto;
}
.app-main--portfolio {
    padding: 0;
    max-width: none;
    margin: 0;
}
</style>
