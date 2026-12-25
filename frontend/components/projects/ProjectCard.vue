<script setup lang="ts">
import { ArrowUpRight, ExternalLink, Github, Layers } from 'lucide-vue-next'
import type { Project } from '~/types/portfolio'

defineProps<{
  project: Project
  featuredLayout?: boolean
}>()
</script>

<template>
  <UiTiltCard
    :max-tilt="5"
    class="glass-surface-hover group flex h-full flex-col rounded-3xl"
  >
    <!-- Project Cover Visual -->
    <NuxtLink
      :to="`/projects/${project.slug}`"
      class="relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-obsidian-950"
    >
      <img
        v-if="project.thumbnail_url"
        :src="project.thumbnail_url"
        :alt="project.title"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      >
      <div
        v-else
        class="flex h-full w-full items-center justify-center bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-obsidian-950"
      >
        <Layers :size="44" class="text-cyanlux-400/40" />
      </div>

      <!-- Sophisticated Hover Overlay -->
      <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" />

      <!-- Category Badges -->
      <div class="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
        <span
          v-for="cat in project.categories"
          :key="cat.id"
          class="rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cyanlux-300 backdrop-blur-md"
        >
          {{ cat.name }}
        </span>
      </div>

      <span
        v-if="project.is_featured"
        class="absolute top-4 right-4 z-20 rounded-full border border-champagne-400/35 bg-obsidian-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-champagne-300 backdrop-blur-md"
      >
        Featured
      </span>
    </NuxtLink>

    <!-- Project Body -->
    <div class="relative z-20 flex flex-1 flex-col p-6 sm:p-7">
      <div class="flex items-start justify-between gap-4">
        <NuxtLink :to="`/projects/${project.slug}`" class="group/title">
          <h3 class="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover/title:text-cyanlux-300 sm:text-2xl">
            {{ project.title }}
          </h3>
        </NuxtLink>
      </div>

      <p class="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400">
        {{ project.short_description }}
      </p>

      <!-- Tech Stack -->
      <div v-if="project.technologies && project.technologies.length > 0" class="mt-5 flex flex-wrap gap-1.5">
        <span
          v-for="tech in project.technologies.slice(0, 6)"
          :key="tech"
          class="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
        >
          {{ tech }}
        </span>
        <span
          v-if="project.technologies.length > 6"
          class="rounded-md border border-white/[0.06] px-2 py-1 font-mono text-[11px] text-slate-500"
        >
          +{{ project.technologies.length - 6 }}
        </span>
      </div>

      <!-- Footer Actions -->
      <div class="mt-auto flex items-center justify-between gap-4 pt-6">
        <NuxtLink
          :to="`/projects/${project.slug}`"
          class="inline-flex items-center gap-1.5 text-sm font-semibold text-cyanlux-300 transition-colors hover:text-cyanlux-200"
        >
          <span>Explore Case Study</span>
          <ArrowUpRight :size="16" class="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </NuxtLink>

        <div class="flex items-center gap-2">
          <a
            v-if="project.github_url"
            :href="project.github_url"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source on GitHub"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
          >
            <Github :size="15" />
          </a>
          <a
            v-if="project.live_url"
            :href="project.live_url"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open live project"
            class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
          >
            <ExternalLink :size="15" />
          </a>
        </div>
      </div>
    </div>
  </UiTiltCard>
</template>
