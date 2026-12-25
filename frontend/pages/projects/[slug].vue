<script setup lang="ts">
import { ArrowLeft, Calendar, ExternalLink, Github, Layers, UserCheck } from 'lucide-vue-next'
import { sanitizeRichHtml } from '~/utils/sanitize'

const route = useRoute()
const config = useRuntimeConfig()
const slug = computed(() => String(route.params.slug || ''))

const { data: projectRes, error } = await useProject(slug)

if (error.value || !projectRes.value?.data) {
  throw createError({
    statusCode: 404,
    statusMessage: 'This project is unavailable or has not been published.',
  })
}

const project = computed(() => projectRes.value!.data!)
const safeFullDescription = computed(() => sanitizeRichHtml(project.value.full_description))
const siteUrl = String(config.public.siteUrl || 'http://localhost:3010').replace(/\/+$/, '')
const canonicalUrl = computed(() => `${siteUrl}/projects/${encodeURIComponent(project.value.slug)}`)

useSeoMeta({
  title: () => `${project.value.seo.title} | Projects`,
  description: () => project.value.seo.description,
  ogTitle: () => project.value.seo.title,
  ogDescription: () => project.value.seo.description,
  ogType: 'article',
  ogUrl: () => canonicalUrl.value,
  ogImage: () => project.value.thumbnail_url || undefined,
  twitterCard: 'summary_large_image',
  twitterTitle: () => project.value.seo.title,
  twitterDescription: () => project.value.seo.description,
  twitterImage: () => project.value.thumbnail_url || undefined,
})

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: project.value.title,
        description: project.value.short_description,
        url: canonicalUrl.value,
        image: project.value.thumbnail_url || undefined,
        keywords: (project.value.technologies || []).join(', '),
      }),
    },
  ],
}))
</script>

<template>
  <article class="pt-32 pb-24 sm:pt-36">
    <div class="section-shell">
      <!-- Breadcrumb / Back -->
      <div class="mb-8 flex flex-wrap items-center justify-between gap-4">
        <NuxtLink
          to="/projects"
          class="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-cyanlux-300"
        >
          <ArrowLeft :size="14" />
          <span>All Projects</span>
        </NuxtLink>

        <div class="flex flex-wrap gap-2">
          <span
            v-for="cat in project.categories"
            :key="cat.id"
            class="eyebrow-pill"
          >
            {{ cat.name }}
          </span>
        </div>
      </div>

      <!-- Hero Header -->
      <header class="max-w-4xl">
        <h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
          {{ project.title }}
        </h1>

        <p class="mt-5 text-base leading-relaxed text-slate-300 sm:text-xl">
          {{ project.short_description }}
        </p>

        <!-- Action Links -->
        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a
            v-if="project.live_url"
            :href="project.live_url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-primary"
          >
            <span>Open Live Project</span>
            <ExternalLink :size="16" />
          </a>

          <a
            v-if="project.github_url"
            :href="project.github_url"
            target="_blank"
            rel="noopener noreferrer"
            class="btn-secondary"
          >
            <Github :size="16" />
            <span>View Source</span>
          </a>

          <NuxtLink to="/#contact" class="btn-ghost border border-white/10">
            <span>Discuss a Similar System</span>
          </NuxtLink>
        </div>
      </header>

      <!-- Main Cover Visual -->
      <div v-if="project.thumbnail_url" class="glass-surface mt-12 overflow-hidden rounded-[2rem] p-3">
        <div class="aspect-[16/9] overflow-hidden rounded-[1.45rem] bg-obsidian-950">
          <img
            :src="project.thumbnail_url"
            :alt="project.title"
            class="h-full w-full object-cover"
          >
        </div>
      </div>

      <!-- Content & Architecture Sidebar -->
      <div class="mt-12 grid gap-8 lg:grid-cols-12">
        <!-- Main Narrative -->
        <div class="space-y-8 lg:col-span-8">
          <div class="glass-surface rounded-3xl p-7 sm:p-10">
            <p class="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">
              Overview & Engineering Scope
            </p>
            <div class="editorial-prose text-base" v-html="safeFullDescription" />
          </div>

          <div v-if="project.architecture_notes" class="glass-surface rounded-3xl p-7 sm:p-9">
            <div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-champagne-300">
              <Layers :size="15" />
              <span>Architecture Notes</span>
            </div>
            <p class="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {{ project.architecture_notes }}
            </p>
          </div>

          <!-- Multi-Screenshot Gallery -->
          <div v-if="project.images && project.images.length > 0">
            <h2 class="mb-4 font-display text-2xl font-bold text-white">
              Screenshots & System Views
            </h2>
            <ProjectsProjectGallery
              :images="project.images"
              :project-title="project.title"
            />
          </div>
        </div>

        <!-- Metadata Sidebar -->
        <aside class="space-y-6 lg:col-span-4">
          <div class="glass-surface rounded-3xl p-6 sm:p-7">
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">
              Project Metadata
            </p>

            <dl class="mt-5 space-y-4 divide-y divide-white/[0.07]">
              <div v-if="project.role" class="pt-1">
                <dt class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  <UserCheck :size="12" />
                  <span>Role</span>
                </dt>
                <dd class="mt-1 text-sm font-medium text-white">
                  {{ project.role }}
                </dd>
              </div>

              <div v-if="project.client_label" class="pt-4">
                <dt class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  Domain / Context
                </dt>
                <dd class="mt-1 text-sm font-medium text-white">
                  {{ project.client_label }}
                </dd>
              </div>

              <div v-if="project.period_label" class="pt-4">
                <dt class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  <Calendar :size="12" />
                  <span>Timeline</span>
                </dt>
                <dd class="mt-1 text-sm font-medium text-white">
                  {{ project.period_label }}
                </dd>
              </div>
            </dl>
          </div>

          <!-- Technology Stack -->
          <div v-if="project.technologies && project.technologies.length > 0" class="glass-surface rounded-3xl p-6 sm:p-7">
            <p class="font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">
              Technologies Used
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="rounded-xl border border-white/10 bg-obsidian-950/75 px-3 py-1.5 font-mono text-xs text-slate-200"
              >
                {{ tech }}
              </span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </article>
</template>
