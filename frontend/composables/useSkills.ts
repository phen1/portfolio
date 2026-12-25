import type { ApiCollectionResponse, Skill, SkillsMeta } from '~/types/portfolio'

export function useSkills(options?: { category?: Ref<string | undefined>; featured?: boolean }) {
  const baseURL = useApiBase()

  const query = computed(() => {
    const params: Record<string, string | number> = {}
    if (options?.category?.value) {
      params.category = options.category.value
    }
    if (options?.featured !== undefined) {
      params.featured = options.featured ? 1 : 0
    }
    return params
  })

  return useFetch<ApiCollectionResponse<Skill, SkillsMeta>>('/skills', {
    key: computed(() => `portfolio:skills:${JSON.stringify(query.value)}`),
    baseURL,
    query,
    default: () => ({
      data: [],
      meta: { total: 0, categories: [] },
    }),
  })
}
