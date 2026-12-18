<template>
    <div
        class="portfolio-footer-art"
        aria-hidden="true" />
</template>

<style scoped>
.portfolio-footer-art {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: var(--footer-art-height);
    background: url('/background_light.png') center bottom / cover no-repeat;
}
html.dark-mode .portfolio-footer-art {
    background-image: url('/background_dark.png');
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.25) 18%, #000 55%);
    mask-image: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.25) 18%, #000 55%);
}
</style>
