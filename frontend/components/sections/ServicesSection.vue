<script setup lang="ts">
import { Check } from 'lucide-vue-next'
import type { Service } from '~/types/portfolio'

defineProps<{
  services: Service[]
}>()
</script>

<template>
  <section id="services" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <UiSectionHeader
        index="05"
        eyebrow="Engineering Services"
        title="Backend Capabilities & Technical Delivery"
        subtitle="Specialized PHP & Laravel engineering tailored for API platforms, relational data architecture, third-party integrations, and system performance."
      />

      <div v-if="services.length === 0" class="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400">
        Services will appear here once published via the admin panel.
      </div>

      <div v-else class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <UiTiltCard
          v-for="(service, idx) in services"
          :key="service.id"
          :max-tilt="4"
          class="glass-surface-hover group flex h-full flex-col rounded-3xl p-7"
          data-reveal-item
        >
          <div class="relative z-20 flex items-center justify-between">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyanlux-400/25 bg-gradient-to-br from-cyanlux-400/20 to-obsidian-800 text-cyanlux-300 transition-transform duration-300 group-hover:scale-105">
              <UiIconRenderer :name="service.icon || 'server'" :size="22" />
            </div>
            <span class="font-mono text-xs text-slate-500">
              0{{ idx + 1 }}
            </span>
          </div>

          <h3 class="relative z-20 mt-6 font-display text-xl font-bold text-white">
            {{ service.title }}
          </h3>

          <p class="relative z-20 mt-3 text-sm leading-relaxed text-slate-300/90">
            {{ service.short_description }}
          </p>

          <p v-if="service.description" class="relative z-20 mt-3 text-xs leading-relaxed text-slate-400">
            {{ service.description }}
          </p>

          <ul
            v-if="service.deliverables && service.deliverables.length > 0"
            class="relative z-20 mt-auto space-y-2 border-t border-white/[0.07] pt-5"
          >
            <li
              v-for="(item, itemIdx) in service.deliverables"
              :key="itemIdx"
              class="flex items-center gap-2.5 text-xs text-slate-300"
            >
              <span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyanlux-400/15 text-cyanlux-300">
                <Check :size="11" />
              </span>
              <span>{{ item }}</span>
            </li>
          </ul>
        </UiTiltCard>
      </div>
    </div>
  </section>
</template>
