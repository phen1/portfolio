<script setup lang="ts">
import { Quote } from 'lucide-vue-next'
import type { SiteSettings, Testimonial } from '~/types/portfolio'

const props = defineProps<{
  testimonials: Testimonial[]
  settings: SiteSettings | null
}>()

const shouldRender = computed(
  () => props.settings?.show_testimonials !== false && props.testimonials.length > 0
)
</script>

<template>
  <section v-if="shouldRender" id="testimonials" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <UiSectionHeader
        index="07"
        eyebrow="Endorsements"
        title="Colleague & Client Testimonials"
        subtitle="Verified recommendations published through the administration dashboard."
      />

      <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <article
          v-for="item in testimonials"
          :key="item.id"
          class="glass-surface-hover flex h-full flex-col rounded-3xl p-7"
          data-reveal-item
        >
          <Quote :size="26" class="text-cyanlux-400/50" />

          <blockquote class="mt-5 flex-1 text-sm leading-relaxed text-slate-200">
            “{{ item.content }}”
          </blockquote>

          <div class="mt-6 flex items-center gap-3.5 border-t border-white/[0.08] pt-5">
            <img
              v-if="item.avatar_url"
              :src="item.avatar_url"
              :alt="item.author_name"
              loading="lazy"
              class="h-11 w-11 rounded-full border border-white/15 object-cover"
            >
            <div
              v-else
              class="flex h-11 w-11 items-center justify-center rounded-full border border-cyanlux-400/30 bg-cyanlux-400/10 font-display text-sm font-bold text-cyanlux-300"
            >
              {{ item.author_name.slice(0, 1).toUpperCase() }}
            </div>

            <div>
              <p class="font-display text-sm font-semibold text-white">
                {{ item.author_name }}
              </p>
              <p class="text-xs text-slate-400">
                {{ item.author_title }}<span v-if="item.company"> · {{ item.company }}</span>
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
