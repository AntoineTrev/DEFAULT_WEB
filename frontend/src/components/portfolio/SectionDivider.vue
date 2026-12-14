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
:deep(.section-divider.p-divider) {
    margin: 8px 0;
}
:deep(.section-divider.p-divider .p-divider-content) {
    background: transparent;
}
.divider-icon {
    color: #15803d;
    font-size: 28px;
}
</style>
