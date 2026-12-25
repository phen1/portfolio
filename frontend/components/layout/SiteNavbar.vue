<script setup lang="ts">
import { Download, Menu, X } from 'lucide-vue-next'
import type { Profile, SiteSettings } from '~/types/portfolio'

const props = defineProps<{
  profile: Profile | null
  settings: SiteSettings | null
}>()

const route = useRoute()
const uiStore = useUiStore()
const isScrolled = ref(false)

const navItems = computed(() => {
  const items = [
    { id: 'home', label: 'Home', to: '/#home' },
    { id: 'about', label: 'About', to: '/#about' },
    { id: 'skills', label: 'Skills', to: '/#skills' },
    { id: 'experience', label: 'Experience', to: '/#experience' },
    { id: 'projects', label: 'Projects', to: route.path.startsWith('/projects') ? '/projects' : '/#projects' },
    { id: 'services', label: 'Services', to: '/#services' },
  ]

  if (props.settings?.show_education !== false || props.settings?.show_certifications !== false) {
    items.push({ id: 'education', label: 'Education', to: '/#education' })
  }

  items.push({ id: 'contact', label: 'Contact', to: '/#contact' })
  return items
})

const brandLabel = computed(() => {
  return props.profile?.brand_name || props.settings?.site_name || props.profile?.full_name || 'Portfolio'
})

function onScroll() {
  isScrolled.value = window.scrollY > 28
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(() => route.fullPath, () => {
  uiStore.closeMobileMenu()
})
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'py-3' : 'py-5'"
  >
    <div class="section-shell">
      <nav
        aria-label="Primary Navigation"
        class="flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6"
        :class="
          isScrolled
            ? 'glass-surface border-white/10 shadow-glass'
            : 'border border-white/[0.04] bg-obsidian-900/45 backdrop-blur-md'
        "
      >
        <!-- Brand / Logo -->
        <NuxtLink
          to="/"
          class="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanlux-400 rounded-lg"
        >
          <img
            v-if="settings?.logo_url"
            :src="settings.logo_url"
            :alt="brandLabel"
            class="h-8 w-auto object-contain"
          >
          <span
            v-else
            class="flex h-9 w-9 items-center justify-center rounded-xl border border-cyanlux-400/35 bg-gradient-to-br from-cyanlux-400/20 to-obsidian-800 font-mono text-xs font-bold tracking-wider text-cyanlux-300 transition-transform duration-300 group-hover:scale-105"
          >
            &lt;/&gt;
          </span>
          <div class="flex flex-col">
            <span class="font-display text-sm font-bold tracking-wider text-white sm:text-base">
              {{ brandLabel }}
            </span>
            <span v-if="profile?.headline" class="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:block">
              {{ profile.headline }}
            </span>
          </div>
        </NuxtLink>

        <!-- Desktop Links -->
        <ul class="hidden items-center gap-1 lg:flex">
          <li v-for="item in navItems" :key="item.id">
            <NuxtLink
              :to="item.to"
              class="rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-200"
              :class="
                (route.path.startsWith('/projects') && item.id === 'projects') ||
                (route.path === '/' && uiStore.activeSection === item.id)
                  ? 'bg-cyanlux-400/15 text-cyanlux-300'
                  : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
              "
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>

        <!-- Desktop Actions -->
        <div class="hidden items-center gap-2.5 lg:flex">
          <a
            v-if="profile?.cv_url"
            :href="profile.cv_url"
            :download="profile.cv_filename || undefined"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary !px-4 !py-2 !text-xs"
          >
            <Download :size="14" />
            <span>Download CV</span>
          </a>
          <NuxtLink
            v-else
            to="/#contact"
            class="btn-secondary !px-4 !py-2 !text-xs"
          >
            <span>Request CV</span>
          </NuxtLink>
        </div>

        <!-- Mobile Menu Toggle -->
        <button
          type="button"
          class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-cyanlux-400/40 hover:text-white lg:hidden"
          :aria-expanded="uiStore.mobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="uiStore.toggleMobileMenu()"
        >
          <X v-if="uiStore.mobileMenuOpen" :size="20" />
          <Menu v-else :size="20" />
        </button>
      </nav>
    </div>

    <!-- Mobile Drawer -->
    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div v-if="uiStore.mobileMenuOpen" class="section-shell mt-2 lg:hidden">
        <div class="glass-surface rounded-2xl p-4 shadow-glass">
          <ul class="space-y-1">
            <li v-for="item in navItems" :key="item.id">
              <NuxtLink
                :to="item.to"
                class="block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-cyanlux-300"
                @click="uiStore.closeMobileMenu()"
              >
                {{ item.label }}
              </NuxtLink>
            </li>
          </ul>
          <div class="mt-4 border-t border-white/10 pt-4">
            <a
              v-if="profile?.cv_url"
              :href="profile.cv_url"
              :download="profile.cv_filename || undefined"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-primary w-full !py-3 !text-xs"
            >
              <Download :size="15" />
              <span>Download CV</span>
            </a>
            <NuxtLink
              v-else
              to="/#contact"
              class="btn-primary w-full !py-3 !text-xs"
              @click="uiStore.closeMobileMenu()"
            >
              <span>Get in Touch</span>
            </NuxtLink>
          </div>
        </div>
      </div>
    </Transition>
  </header>
</template>
