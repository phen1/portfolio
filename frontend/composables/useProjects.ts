import type {
  ApiCollectionResponse,
  ApiResponse,
  PaginationMeta,
  Project,
  ProjectCategory,
} from '~/types/portfolio'

export interface ProjectQueryOptions {
  category?: Ref<string>
  featured?: Ref<boolean | undefined> | boolean
  search?: Ref<string>
  sort?: Ref<string>
  page?: Ref<number>
  perPage?: number
}

export function useProjects(options: ProjectQueryOptions = {}) {
  const baseURL = useApiBase()

  const query = computed(() => {
    const params: Record<string, string | number> = {
      per_page: options.perPage ?? 12,
      page: options.page?.value ?? 1,
    }

    if (options.category?.value) {
      params.category = options.category.value
    }

    const featuredVal = typeof options.featured === 'boolean'
      ? options.featured
      : options.featured?.value

    if (featuredVal !== undefined) {
      params.featured = featuredVal ? 1 : 0
    }

    if (options.search?.value?.trim()) {
      params.search = options.search.value.trim()
    }

    if (options.sort?.value) {
      params.sort = options.sort.value
    }

    return params
  })

  return useFetch<ApiCollectionResponse<Project, PaginationMeta>>('/projects', {
    key: computed(() => `portfolio:projects:${JSON.stringify(query.value)}`),
    baseURL,
    query,
    default: () => ({
      data: [],
      meta: {
        current_page: 1,
        last_page: 1,
        per_page: options.perPage ?? 12,
        total: 0,
        from: null,
        to: null,
      },
    }),
  })
}

export function useProject(slug: MaybeRefOrGetter<string>) {
  const baseURL = useApiBase()
  const resolvedSlug = computed(() => toValue(slug))

  return useFetch<ApiResponse<Project | null>>(() => `/projects/${encodeURIComponent(resolvedSlug.value)}`, {
    key: computed(() => `portfolio:project:${resolvedSlug.value}`),
    baseURL,
    default: () => ({ data: null }),
  })
}

export function useProjectCategories() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<ProjectCategory, { total: number }>>('/project-categories', {
    key: 'portfolio:project-categories',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
