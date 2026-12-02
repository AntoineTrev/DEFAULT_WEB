<template>
    <Toast />
    <AppNavbar v-if="!isHome" />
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
    padding: 1.5rem;
    max-width: 1200px;
    margin: 0 auto;
}
.app-main--portfolio {
    padding: 0;
    max-width: none;
    margin: 0;
}
</style>
