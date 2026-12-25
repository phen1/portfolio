<script setup lang="ts">
import { Compass, Layers, ShieldCheck, Sparkles } from 'lucide-vue-next'
import type { AboutSection, Profile } from '~/types/portfolio'
import { sanitizeRichHtml } from '~/utils/sanitize'

const props = defineProps<{
  about: AboutSection | null
  profile: Profile | null
}>()

const safeBiography = computed(() => sanitizeRichHtml(props.about?.biography))
const portraitSrc = computed(() => props.about?.profile_image_url || props.profile?.avatar_url || null)
</script>

<template>
  <section v-if="about" id="about" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <UiSectionHeader
        index="01"
        :eyebrow="about.section_subtitle || 'About Me'"
        :title="about.section_title"
      />

      <div class="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <!-- Left Portrait & Technical Interests Column -->
        <div class="lg:col-span-5" data-reveal-item>
          <div class="glass-surface relative overflow-hidden rounded-3xl p-4">
            <div class="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian-850">
              <img
                v-if="portraitSrc"
                :src="portraitSrc"
                :alt="profile?.full_name || 'Developer portrait'"
                loading="lazy"
                class="h-full w-full object-cover"
              >
              <div
                v-else
                class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-obsidian-800 to-obsidian-950 p-8 text-center"
              >
                <span class="font-mono text-4xl font-bold text-cyanlux-400/80">&lt;/&gt;</span>
                <p class="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                  {{ profile?.headline || 'Backend Engineer' }}
                </p>
              </div>
              <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/70 via-transparent to-transparent" />
            </div>

            <div class="mt-4 flex items-center justify-between px-2 pb-1">
              <div>
                <p class="font-display text-sm font-semibold text-white">
                  {{ profile?.full_name }}
                </p>
                <p class="font-mono text-xs text-cyanlux-300">
                  {{ profile?.headline }}
                </p>
              </div>
              <span
                v-if="profile?.years_of_experience_label"
                class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300"
              >
                {{ profile.years_of_experience_label }}
              </span>
            </div>
          </div>

          <!-- Technical Interests -->
          <div
            v-if="about.technical_interests && about.technical_interests.length > 0"
            class="glass-surface mt-6 rounded-3xl p-6"
          >
            <div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">
              <Sparkles :size="14" />
              <span>Technical Interests</span>
            </div>
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="interest in about.technical_interests"
                :key="interest"
                class="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-200 transition-colors hover:border-cyanlux-400/40 hover:text-cyanlux-200"
              >
                {{ interest }}
              </span>
            </div>
          </div>
        </div>

        <!-- Right Editorial Narrative & Pillars -->
        <div class="space-y-8 lg:col-span-7">
          <!-- Main Biography -->
          <div class="glass-surface rounded-3xl p-7 sm:p-9" data-reveal-item>
            <div class="editorial-prose text-base sm:text-[1.05rem]" v-html="safeBiography" />

            <div
              v-if="about.career_background"
              class="mt-6 border-t border-white/[0.08] pt-6 text-sm leading-relaxed text-slate-400"
            >
              <p class="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-400">
                Career Background
              </p>
              <p>{{ about.career_background }}</p>
            </div>
          </div>

          <!-- Philosophy & Working Approach -->
          <div class="grid gap-5 sm:grid-cols-2" data-reveal-item>
            <div v-if="about.development_philosophy" class="glass-surface-hover rounded-2xl p-6">
              <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyanlux-400/30 bg-cyanlux-400/10 text-cyanlux-300">
                <Compass :size="18" />
              </div>
              <h3 class="font-display text-base font-semibold text-white">
                Development Philosophy
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-400">
                {{ about.development_philosophy }}
              </p>
            </div>

            <div v-if="about.working_approach" class="glass-surface-hover rounded-2xl p-6">
              <div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                <Layers :size="18" />
              </div>
              <h3 class="font-display text-base font-semibold text-white">
                Working Approach
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-slate-400">
                {{ about.working_approach }}
              </p>
            </div>
          </div>

          <!-- Professional Strengths -->
          <div
            v-if="about.strengths && about.strengths.length > 0"
            class="grid gap-4 sm:grid-cols-2"
            data-reveal-item
          >
            <div
              v-for="(strength, idx) in about.strengths"
              :key="`${strength.title}-${idx}`"
              class="group rounded-2xl border border-white/[0.07] bg-obsidian-850/70 p-5 transition-all duration-300 hover:border-cyanlux-400/35 hover:bg-obsidian-800/80"
            >
              <div class="flex items-start gap-3">
                <ShieldCheck :size="18" class="mt-0.5 shrink-0 text-cyanlux-400" />
                <div>
                  <h4 class="font-display text-sm font-semibold text-white">
                    {{ strength.title }}
                  </h4>
                  <p class="mt-1.5 text-xs leading-relaxed text-slate-400">
                    {{ strength.description }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
