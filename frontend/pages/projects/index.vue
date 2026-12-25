<script setup lang="ts">
import { ArrowLeft, ChevronLeft, ChevronRight, Search } from 'lucide-vue-next'

const config = useRuntimeConfig()
const route = useRoute()
const router = useRouter()

const selectedCategory = ref<string>(String(route.query.category || ''))
const searchInput = ref<string>(String(route.query.search || ''))
const debouncedSearch = ref<string>(searchInput.value)
const selectedSort = ref<string>(String(route.query.sort || 'order'))
const currentPage = ref<number>(Math.max(1, Number(route.query.page || 1)))

let searchTimer: ReturnType<typeof setTimeout> | null = null
watch(searchInput, (value) => {
  if (searchTimer) clearTimeout(searchTimer)
  searchTimer = setTimeout(() => {
    debouncedSearch.value = value
    currentPage.value = 1
  }, 260)
})

watch([selectedCategory, selectedSort], () => {
  currentPage.value = 1
})

watch([selectedCategory, debouncedSearch, selectedSort, currentPage], () => {
  if (!import.meta.client) return
  const query: Record<string, string> = {}
  if (selectedCategory.value) query.category = selectedCategory.value
  if (debouncedSearch.value.trim()) query.search = debouncedSearch.value.trim()
  if (selectedSort.value && selectedSort.value !== 'order') query.sort = selectedSort.value
  if (currentPage.value > 1) query.page = String(currentPage.value)
  router.replace({ query })
})

const [{ data: projectsRes, pending }, { data: categoriesRes }, { data: seoRes }] = await Promise.all([
  useProjects({
    category: selectedCategory,
    search: debouncedSearch,
    sort: selectedSort,
    page: currentPage,
    perPage: 9,
  }),
  useProjectCategories(),
  useSeo('projects'),
])

const projects = computed(() => projectsRes.value?.data ?? [])
const meta = computed(() => projectsRes.value?.meta)
const categories = computed(() => categoriesRes.value?.data ?? [])
const seo = computed(() => seoRes.value?.data ?? null)
const siteUrl = String(config.public.siteUrl || 'http://localhost:3010').replace(/\/+$/, '')

useSeoMeta({
  title: () => seo.value?.meta_title || 'Projects | PHP Backend Developer Portfolio',
  description: () => seo.value?.meta_description || 'Explore published backend architecture and full-stack projects.',
  ogTitle: () => seo.value?.og_title || seo.value?.meta_title || 'Projects',
  ogDescription: () => seo.value?.og_description || seo.value?.meta_description || '',
  ogType: 'website',
  ogUrl: `${siteUrl}/projects`,
  twitterCard: 'summary_large_image',
})

useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/projects` }],
})
</script>

<template>
  <div class="pt-32 pb-24 sm:pt-36">
    <div class="section-shell">
      <NuxtLink
        to="/"
        class="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-cyanlux-300"
      >
        <ArrowLeft :size="14" />
        <span>Back to Portfolio</span>
      </NuxtLink>

      <UiSectionHeader
        index="ARCHIVE"
        eyebrow="Published Case Studies"
        title="All Engineering Projects"
        subtitle="Filter by domain or search across published backend systems, APIs, and web platforms."
      />

      <!-- Search, Sort & Category Controls -->
      <div class="glass-surface mb-10 rounded-3xl p-5 sm:p-6">
        <div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div class="relative flex-1 max-w-md">
            <Search :size="16" class="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400" />
            <input
              v-model="searchInput"
              type="search"
              placeholder="Search projects by title or description..."
              aria-label="Search projects"
              class="w-full rounded-xl border border-white/10 bg-obsidian-950/75 py-3 pr-4 pl-11 text-sm text-white placeholder-slate-500 focus:border-cyanlux-400/60 focus:outline-none focus:ring-2 focus:ring-cyanlux-400/40"
            >
          </div>

          <div class="flex items-center gap-3">
            <label for="project-sort" class="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">
              Sort
            </label>
            <select
              id="project-sort"
              v-model="selectedSort"
              class="rounded-xl border border-white/10 bg-obsidian-950/85 px-3.5 py-2.5 text-xs text-slate-200 focus:border-cyanlux-400/60 focus:outline-none"
            >
              <option value="order">Curated Order</option>
              <option value="latest">Most Recent</option>
              <option value="title">Alphabetical</option>
            </select>
          </div>
        </div>

        <div v-if="categories.length > 0" class="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5">
          <button
            type="button"
            class="rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all"
            :class="
              selectedCategory === ''
                ? 'border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
            "
            @click="selectedCategory = ''"
          >
            All Categories
          </button>

          <button
            v-for="cat in categories"
            :key="cat.id"
            type="button"
            class="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all"
            :class="
              selectedCategory === cat.slug
                ? 'border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200'
                : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
            "
            @click="selectedCategory = cat.slug"
          >
            <span>{{ cat.name }}</span>
            <span v-if="cat.projects_count !== undefined" class="font-mono text-[10px] text-slate-400">
              {{ cat.projects_count }}
            </span>
          </button>
        </div>
      </div>

      <!-- Loading Skeletons -->
      <div v-if="pending" class="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        <UiSkeletonBlock v-for="n in 3" :key="n" height="h-80" />
      </div>

      <!-- Empty State -->
      <div v-else-if="projects.length === 0" class="glass-surface rounded-3xl p-14 text-center">
        <p class="font-display text-xl font-semibold text-white">
          No matching published projects
        </p>
        <p class="mt-2 text-sm text-slate-400">
          Try clearing your search query or switching to another project category.
        </p>
        <button
          type="button"
          class="btn-secondary mt-6"
          @click="selectedCategory = ''; searchInput = ''; debouncedSearch = ''"
        >
          Reset Filters
        </button>
      </div>

      <!-- Projects Grid -->
      <div v-else class="grid gap-7 md:grid-cols-2">
        <ProjectsProjectCard
          v-for="project in projects"
          :key="project.id"
          :project="project"
        />
      </div>

      <!-- Pagination -->
      <nav
        v-if="meta && meta.last_page > 1"
        aria-label="Projects pagination"
        class="mt-12 flex items-center justify-center gap-3"
      >
        <button
          type="button"
          :disabled="currentPage <= 1"
          class="btn-secondary !px-4 !py-2.5 !text-xs disabled:opacity-40"
          @click="currentPage = Math.max(1, currentPage - 1)"
        >
          <ChevronLeft :size="15" />
          <span>Previous</span>
        </button>

        <span class="font-mono text-xs text-slate-400">
          Page {{ meta.current_page }} of {{ meta.last_page }}
        </span>

        <button
          type="button"
          :disabled="currentPage >= meta.last_page"
          class="btn-secondary !px-4 !py-2.5 !text-xs disabled:opacity-40"
          @click="currentPage = Math.min(meta.last_page, currentPage + 1)"
        >
          <span>Next</span>
          <ChevronRight :size="15" />
        </button>
      </nav>
    </div>
  </div>
</template>
