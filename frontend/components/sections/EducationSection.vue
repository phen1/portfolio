<script setup lang="ts">
import { Award, ExternalLink, GraduationCap, MapPin } from 'lucide-vue-next'
import type { Certification, Education, SiteSettings } from '~/types/portfolio'

const props = defineProps<{
  educations: Education[]
  certifications: Certification[]
  settings: SiteSettings | null
}>()

const showEducationList = computed(
  () => props.settings?.show_education !== false && props.educations.length > 0
)
const showCertificationList = computed(
  () => props.settings?.show_certifications !== false && props.certifications.length > 0
)
const hasContent = computed(() => showEducationList.value || showCertificationList.value)
</script>

<template>
  <section v-if="hasContent" id="education" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <UiSectionHeader
        index="06"
        eyebrow="Credentials"
        title="Education & Certifications"
        subtitle="Academic foundation and verified professional credentials maintained directly through the CMS."
      />

      <div
        class="grid gap-8"
        :class="showEducationList && showCertificationList ? 'lg:grid-cols-2' : 'lg:grid-cols-1 max-w-4xl'"
      >
        <!-- Education Column -->
        <div v-if="showEducationList" class="space-y-5">
          <div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">
            <GraduationCap :size="16" />
            <span>Academic Background</span>
          </div>

          <article
            v-for="edu in educations"
            :key="edu.id"
            class="glass-surface-hover rounded-3xl p-6 sm:p-7"
            data-reveal-item
          >
            <div class="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 class="font-display text-lg font-bold text-white sm:text-xl">
                  {{ edu.degree }}
                </h3>
                <p class="mt-1 text-sm font-medium text-cyanlux-300">
                  {{ edu.institution }}
                </p>
                <p v-if="edu.field_of_study" class="mt-1 text-xs text-slate-400">
                  {{ edu.field_of_study }}
                </p>
              </div>

              <span
                v-if="edu.start_year || edu.end_year"
                class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300"
              >
                {{ [edu.start_year, edu.end_year].filter(Boolean).join(' — ') }}
              </span>
            </div>

            <p v-if="edu.location" class="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">
              <MapPin :size="12" />
              <span>{{ edu.location }}</span>
            </p>

            <p v-if="edu.description" class="mt-4 text-sm leading-relaxed text-slate-400">
              {{ edu.description }}
            </p>
          </article>
        </div>

        <!-- Certifications Column -->
        <div v-if="showCertificationList" class="space-y-5">
          <div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-champagne-300">
            <Award :size="16" />
            <span>Certifications</span>
          </div>

          <article
            v-for="cert in certifications"
            :key="cert.id"
            class="glass-surface-hover rounded-3xl p-6 sm:p-7"
            data-reveal-item
          >
            <div class="flex items-start justify-between gap-4">
              <div>
                <h3 class="font-display text-lg font-bold text-white">
                  {{ cert.title }}
                </h3>
                <p class="mt-1 text-sm font-medium text-champagne-300">
                  {{ cert.issuer }}
                </p>
              </div>

              <a
                v-if="cert.credential_url"
                :href="cert.credential_url"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
                aria-label="Verify credential"
              >
                <ExternalLink :size="15" />
              </a>
            </div>

            <div class="mt-3 flex flex-wrap gap-3 font-mono text-[11px] text-slate-400">
              <span v-if="cert.issue_date">Issued: {{ cert.issue_date }}</span>
              <span v-if="cert.credential_id">ID: {{ cert.credential_id }}</span>
            </div>

            <p v-if="cert.description" class="mt-3 text-sm leading-relaxed text-slate-400">
              {{ cert.description }}
            </p>
          </article>
        </div>
      </div>
    </div>
  </section>
</template>
