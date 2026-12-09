<script setup lang="ts">
useScrollReveal()

const { close } = useNav()
</script>

<template>
  <div>
    <AppMobileBar />
    <AppSidebar />
    <div class="sidebar-backdrop" @click="close" />

    <main class="site-main">
      <slot />
      <SiteFooter />
    </main>

    <BackToTop />
    <ScreenshotLightbox />
  </div>
</template>
