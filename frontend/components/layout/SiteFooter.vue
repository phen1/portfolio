<script setup lang="ts">
import { ArrowUp } from 'lucide-vue-next'
import type { Profile, SiteSettings, SocialLink } from '~/types/portfolio'

const props = defineProps<{
  profile: Profile | null
  settings: SiteSettings | null
  socialLinks: SocialLink[]
}>()

const currentYear = new Date().getFullYear()

const footerBrand = computed(() => props.profile?.brand_name || props.settings?.site_name || props.profile?.full_name || 'Portfolio')
const copyrightHolder = computed(() => props.settings?.copyright_name || props.profile?.full_name || footerBrand.value)

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

const footerNav = [
  { label: 'Home', to: '/#home' },
  { label: 'About', to: '/#about' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Experience', to: '/#experience' },
  { label: 'Projects', to: '/projects' },
  { label: 'Services', to: '/#services' },
  { label: 'Contact', to: '/#contact' },
]
</script>

<template>
  <footer class="relative border-t border-white/[0.08] bg-obsidian-950/90">
    <div class="section-shell py-14 sm:py-16">
      <div class="grid gap-10 md:grid-cols-12 md:items-start">
        <!-- Brand & Summary -->
        <div class="md:col-span-5">
          <div class="flex items-center gap-3">
            <span class="flex h-9 w-9 items-center justify-center rounded-xl border border-cyanlux-400/35 bg-cyanlux-400/10 font-mono text-xs font-bold text-cyanlux-300">
              &lt;/&gt;
            </span>
            <div>
              <p class="font-display text-base font-bold tracking-wider text-white">
                {{ footerBrand }}
              </p>
              <p v-if="profile?.headline" class="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
                {{ profile.headline }}
              </p>
            </div>
          </div>

          <p v-if="settings?.footer_description || profile?.short_bio" class="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
            {{ settings?.footer_description || profile?.short_bio }}
          </p>
        </div>

        <!-- Navigation -->
        <div class="md:col-span-4">
          <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
            Navigation
          </p>
          <ul class="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5">
            <li v-for="link in footerNav" :key="link.label">
              <NuxtLink
                :to="link.to"
                class="text-sm text-slate-300 transition-colors hover:text-cyanlux-300"
              >
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Social & Back to top -->
        <div class="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">
          <div v-if="socialLinks.length > 0" class="w-full md:text-right">
            <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
              Connect
            </p>
            <div class="mt-4 flex flex-wrap gap-2.5 md:justify-end">
              <a
                v-for="link in socialLinks"
                :key="link.id"
                :href="link.url"
                :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
                :rel="link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                :aria-label="link.label"
                class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyanlux-400/45 hover:bg-cyanlux-400/10 hover:text-cyanlux-300"
              >
                <UiIconRenderer :name="link.icon || link.platform" :size="17" />
              </a>
            </div>
          </div>

          <button
            type="button"
            class="btn-secondary !px-4 !py-2.5 !text-xs"
            aria-label="Back to top"
            @click="scrollToTop"
          >
            <ArrowUp :size="14" />
            <span>Back to Top</span>
          </button>
        </div>
      </div>

      <div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row">
        <p>© {{ currentYear }} {{ copyrightHolder }}. All rights reserved.</p>
        <p class="font-mono text-[11px] text-slate-500">
          Nuxt 3 SSR · Vue 3 · Three.js · Laravel API · Filament CMS
        </p>
      </div>
    </div>
  </footer>
</template>
