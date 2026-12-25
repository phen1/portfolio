<script setup lang="ts">
import { Briefcase, Calendar, CheckCircle2, MapPin, Sparkles } from 'lucide-vue-next'
import type { Experience } from '~/types/portfolio'

defineProps<{
  experiences: Experience[]
}>()
</script>

<template>
  <section id="experience" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <UiSectionHeader
        index="03"
        eyebrow="Work Experience"
        title="Engineering Timeline"
        subtitle="Career progression across backend API architecture, system maintenance, bug resolution, and performance tuning."
      />

      <div v-if="experiences.length === 0" class="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400">
        Work experience entries will appear here once published in the admin dashboard.
      </div>

      <div v-else class="relative pl-6 sm:pl-10">
        <!-- Vertical Luminous Spine -->
        <div
          class="pointer-events-none absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-cyanlux-400/70 via-white/15 to-transparent sm:left-3.5"
          aria-hidden="true"
        />

        <ol class="space-y-8">
          <li
            v-for="exp in experiences"
            :key="exp.id"
            class="relative"
            data-reveal-item
          >
            <!-- Timeline Node -->
            <span
              class="absolute -left-[1.45rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[2.15rem]"
              :class="
                exp.is_current
                  ? 'border-cyanlux-300 bg-obsidian-950 shadow-glow-cyan'
                  : 'border-white/30 bg-obsidian-900'
              "
              aria-hidden="true"
            >
              <span
                class="h-1.5 w-1.5 rounded-full"
                :class="exp.is_current ? 'bg-cyanlux-400' : 'bg-slate-400'"
              />
            </span>

            <article class="glass-surface-hover rounded-3xl p-6 sm:p-8">
              <div class="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <div class="flex flex-wrap items-center gap-2.5">
                    <h3 class="font-display text-xl font-bold text-white sm:text-2xl">
                      {{ exp.job_title }}
                    </h3>
                    <span
                      v-if="exp.is_current"
                      class="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300"
                    >
                      Current
                    </span>
                  </div>

                  <div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300">
                    <span class="inline-flex items-center gap-1.5 font-medium text-cyanlux-300">
                      <Briefcase :size="14" />
                      <span>{{ exp.company_name }}</span>
                    </span>
                    <span v-if="exp.employment_type" class="text-slate-400">
                      · {{ exp.employment_type }}
                    </span>
                    <span v-if="exp.location" class="inline-flex items-center gap-1 text-slate-400">
                      <MapPin :size="13" />
                      <span>{{ exp.location }}</span>
                    </span>
                  </div>
                </div>

                <span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200">
                  <Calendar :size="13" class="text-cyanlux-400" />
                  <span>{{ exp.period_label }}</span>
                </span>
              </div>

              <p v-if="exp.description" class="mt-5 text-sm leading-relaxed text-slate-300">
                {{ exp.description }}
              </p>

              <!-- Responsibilities -->
              <div v-if="exp.responsibilities && exp.responsibilities.length > 0" class="mt-6">
                <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  Key Responsibilities
                </p>
                <ul class="mt-3 space-y-2.5">
                  <li
                    v-for="(item, index) in exp.responsibilities"
                    :key="index"
                    class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                  >
                    <CheckCircle2 :size="16" class="mt-0.5 shrink-0 text-cyanlux-400" />
                    <span>{{ item }}</span>
                  </li>
                </ul>
              </div>

              <!-- Optional Verified Achievements -->
              <div v-if="exp.achievements && exp.achievements.length > 0" class="mt-6 rounded-2xl border border-champagne-400/20 bg-champagne-400/[0.05] p-4">
                <p class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-300">
                  <Sparkles :size="13" />
                  <span>Highlights</span>
                </p>
                <ul class="mt-2.5 space-y-1.5 text-sm text-slate-200">
                  <li v-for="(ach, index) in exp.achievements" :key="index">
                    • {{ ach }}
                  </li>
                </ul>
              </div>

              <!-- Technologies -->
              <div v-if="exp.technologies && exp.technologies.length > 0" class="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
                <span
                  v-for="tech in exp.technologies"
                  :key="tech"
                  class="rounded-lg border border-white/10 bg-obsidian-950/60 px-3 py-1 font-mono text-[11px] text-slate-300"
                >
                  {{ tech }}
                </span>
              </div>
            </article>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
