<script setup lang="ts">
const { data: profileRes } = await useProfile()
const { data: settingsRes } = await useSiteSettings()
const { data: socialRes } = await useSocialLinks()

const profile = computed(() => profileRes.value?.data ?? null)
const settings = computed(() => settingsRes.value?.data ?? null)
const socialLinks = computed(() => socialRes.value?.data ?? [])

useHead(() => ({
  link: settings.value?.favicon_url
    ? [{ rel: 'icon', href: settings.value.favicon_url }]
    : [],
}))
</script>

<template>
  <div class="relative min-h-screen bg-obsidian-900 text-slate-100">
    <!-- Subtle persistent architectural grid & ambient glow -->
    <div
      class="pointer-events-none fixed inset-0 -z-10 bg-grid-subtle bg-grid-48 opacity-40"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none fixed inset-0 -z-10 bg-radial-spotlight"
      aria-hidden="true"
    />

    <LayoutSiteNavbar :profile="profile" :settings="settings" />

    <main id="main-content" class="relative z-10">
      <slot />
    </main>

    <LayoutSiteFooter :profile="profile" :settings="settings" :social-links="socialLinks" />
  </div>
</template>
