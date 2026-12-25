<script setup lang="ts">
import { ArrowDownRight, ArrowUpRight, Download, MapPin, Sparkles } from 'lucide-vue-next'
import type { HeroSection, Profile, SiteSettings, SocialLink } from '~/types/portfolio'

const props = defineProps<{
  hero: HeroSection | null
  profile: Profile | null
  settings: SiteSettings | null
  socialLinks: SocialLink[]
}>()

const heroRoot = ref<HTMLElement | null>(null)
const { prefersReducedMotion, webglSupported } = useMotionPreference()

const LazyHeroCanvas = defineAsyncComponent(() => import('~/components/three/HeroArchitectureCanvas.vue'))

const shouldRender3D = computed(() => {
  return (
    props.settings?.enable_3d_effects !== false &&
    webglSupported.value &&
    !prefersReducedMotion.value
  )
})

const accentColor = computed(() => props.hero?.accent_color || '#38BDF8')

onMounted(async () => {
  if (prefersReducedMotion.value || !heroRoot.value) {
    return
  }

  const { gsap } = await import('gsap')
  const ctx = gsap.context(() => {
    gsap.from('[data-hero-reveal]', {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    })
  }, heroRoot.value)

  onUnmounted(() => {
    ctx.revert()
  })
})
</script>

<template>
  <section
    id="home"
    ref="heroRoot"
    class="relative flex min-h-[96vh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
  >
    <!-- Ambient atmospheric gradients -->
    <div
      class="pointer-events-none absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]"
      :style="{ background: `radial-gradient(circle, ${accentColor}, transparent 70%)` }"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute bottom-[-12%] left-[-8%] h-[420px] w-[420px] rounded-full bg-champagne-400/15 opacity-25 blur-[120px]"
      aria-hidden="true"
    />

    <div class="section-shell relative z-10">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
        <!-- Editorial Left Column -->
        <div class="lg:col-span-7">
          <div data-hero-reveal class="flex flex-wrap items-center gap-3">
            <span v-if="hero?.eyebrow_text || profile?.headline" class="eyebrow-pill">
              <Sparkles :size="12" />
              <span>{{ hero?.eyebrow_text || profile?.headline }}</span>
            </span>

            <span
              v-if="profile?.is_available && profile?.availability_status"
              class="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300"
            >
              <span class="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              <span>{{ profile.availability_status }}</span>
            </span>
          </div>

          <h1
            data-hero-reveal
            class="mt-7 font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.15rem]"
          >
            <span class="block">{{ hero?.title || profile?.full_name }}</span>
            <span
              v-if="hero?.highlighted_title"
              class="mt-1 block text-gradient-accent"
            >
              {{ hero.highlighted_title }}
            </span>
          </h1>

          <p
            v-if="profile?.full_name || hero?.subtitle"
            data-hero-reveal
            class="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-slate-300 sm:text-sm"
          >
            <span v-if="profile?.full_name" class="text-white font-semibold">{{ profile.full_name }}</span>
            <span v-if="profile?.full_name && (profile?.headline || hero?.subtitle)" class="text-cyanlux-400">/</span>
            <span class="text-cyanlux-300">{{ hero?.subtitle || profile?.headline }}</span>
          </p>

          <p
            v-if="hero?.description || profile?.short_bio"
            data-hero-reveal
            class="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
          >
            {{ hero?.description || profile?.short_bio }}
          </p>

          <!-- Action Buttons -->
          <div data-hero-reveal class="mt-9 flex flex-wrap items-center gap-3.5">
            <NuxtLink
              :to="hero?.primary_cta_url || '#projects'"
              class="btn-primary"
            >
              <span>{{ hero?.primary_cta_label || 'View Projects' }}</span>
              <ArrowUpRight :size="17" />
            </NuxtLink>

            <NuxtLink
              :to="hero?.secondary_cta_url || '#contact'"
              class="btn-secondary"
            >
              <span>{{ hero?.secondary_cta_label || 'Contact Me' }}</span>
              <ArrowDownRight :size="16" />
            </NuxtLink>

            <a
              v-if="hero?.show_cv_button !== false && profile?.cv_url"
              :href="profile.cv_url"
              :download="profile.cv_filename || undefined"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-ghost border border-white/10"
            >
              <Download :size="15" />
              <span>{{ hero?.cv_button_label || 'Download CV' }}</span>
            </a>
          </div>

          <!-- Meta strip + Social Links -->
          <div
            data-hero-reveal
            class="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-7"
          >
            <div v-if="profile?.years_of_experience_label" class="flex flex-col">
              <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Experience</span>
              <span class="mt-1 font-display text-sm font-semibold text-white">
                {{ profile.years_of_experience_label }}
              </span>
            </div>

            <div v-if="profile?.location" class="flex flex-col">
              <span class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Location</span>
              <span class="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-200">
                <MapPin :size="14" class="text-cyanlux-400" />
                <span>{{ profile.location }}</span>
              </span>
            </div>

            <div
              v-if="hero?.show_social_links !== false && socialLinks.length > 0"
              class="flex items-center gap-2 sm:ml-auto"
            >
              <a
                v-for="link in socialLinks"
                :key="link.id"
                :href="link.url"
                :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
                :rel="link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                :aria-label="link.label"
                class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyanlux-400/50 hover:bg-cyanlux-400/10 hover:text-cyanlux-300"
              >
                <UiIconRenderer :name="link.icon || link.platform" :size="17" />
              </a>
            </div>
          </div>
        </div>

        <!-- Interactive 3D Visual Right Column -->
        <div class="relative lg:col-span-5">
          <div
            class="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-obsidian-850/60 shadow-glass"
          >
            <ClientOnly>
              <LazyHeroCanvas
                v-if="shouldRender3D"
                :mode="hero?.three_d_mode || 'architectural_core'"
                :accent-color="accentColor"
              />
              <ThreeHeroStaticFallback
                v-else
                :accent-color="accentColor"
                :headline="profile?.headline || 'PHP Backend Developer'"
              />
              <template #fallback>
                <ThreeHeroStaticFallback
                  :accent-color="accentColor"
                  :headline="profile?.headline || 'PHP Backend Developer'"
                />
              </template>
            </ClientOnly>

            <!-- Subtle architectural HUD corner annotations -->
            <div class="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian-950/70 px-4 py-2.5 backdrop-blur-md">
              <div class="flex items-center gap-2 font-mono text-[11px] text-slate-300">
                <span class="h-2 w-2 rounded-full bg-cyanlux-400" />
                <span>{{ profile?.headline || 'Systems Architecture' }}</span>
              </div>
              <span class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                {{ shouldRender3D ? 'Interactive 3D' : 'Architectural View' }}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
