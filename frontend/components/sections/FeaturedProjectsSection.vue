<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import type { Project, ProjectCategory } from '~/types/portfolio'

const props = defineProps<{
  projects: Project[]
  categories: ProjectCategory[]
}>()

const activeCategory = ref<string>('all')

const filteredProjects = computed(() => {
  if (activeCategory.value === 'all') {
    return props.projects
  }

  return props.projects.filter((project) =>
    project.categories.some((cat) => cat.slug === activeCategory.value)
  )
})
</script>

<template>
  <section id="projects" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <div class="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <UiSectionHeader
          index="04"
          eyebrow="Selected Systems"
          title="Featured Architecture & Projects"
          subtitle="Production backend systems and full-stack platforms spanning sports, digital news, lottery operations, and enterprise HRM."
          class="!mb-0"
        />

        <NuxtLink to="/projects" class="btn-secondary shrink-0 self-start lg:self-end">
          <span>View All Projects</span>
          <ArrowRight :size="16" />
        </NuxtLink>
      </div>

      <!-- Category Filters -->
      <div
        v-if="categories.length > 0"
        role="tablist"
        aria-label="Filter projects by category"
        class="mb-10 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          role="tab"
          :aria-selected="activeCategory === 'all'"
          class="rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200"
          :class="
            activeCategory === 'all'
              ? 'border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200 shadow-glow-cyan'
              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
          "
          @click="activeCategory = 'all'"
        >
          All Domains
        </button>

        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.slug"
          class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200"
          :class="
            activeCategory === cat.slug
              ? 'border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200 shadow-glow-cyan'
              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
          "
          @click="activeCategory = cat.slug"
        >
          <span>{{ cat.name }}</span>
          <span
            v-if="cat.projects_count !== undefined"
            class="rounded-full bg-white/[0.07] px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
          >
            {{ cat.projects_count }}
          </span>
        </button>
      </div>

      <!-- Empty State -->
      <div v-if="filteredProjects.length === 0" class="glass-surface rounded-3xl p-12 text-center text-sm text-slate-400">
        No published projects match this category right now.
      </div>

      <!-- Projects Showcase Grid -->
      <div v-else class="grid gap-7 md:grid-cols-2">
        <div
          v-for="project in filteredProjects"
          :key="project.id"
          data-reveal-item
        >
          <ProjectsProjectCard :project="project" />
        </div>
      </div>
    </div>
  </section>
</template>
