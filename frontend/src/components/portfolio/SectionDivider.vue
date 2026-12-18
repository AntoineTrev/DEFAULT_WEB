<template>
    <Divider
        align="center"
        class="section-divider">
        <i
            :class="icon"
            class="divider-icon"
            aria-hidden="true" />
    </Divider>
</template>

<script setup lang="ts">
import Divider from 'primevue/divider'

defineProps<{
    icon: string
}>()
</script>

<style scoped>
.section-divider.p-divider {
    margin: var(--p-space-2) 0;
    --p-divider-content-background: var(--p-app-surface);
}
.section-divider :deep(.p-divider-content) {
    background: var(--p-app-surface);
}
.divider-icon {
    color: var(--p-app-accent);
    font-size: 28px;
}
</style>
