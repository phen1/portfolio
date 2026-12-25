import type { ApiResponse, SeoSetting } from '~/types/portfolio'

export function useSeo(pageKey: string) {
  const baseURL = useApiBase()

  return useFetch<ApiResponse<SeoSetting | null>>(`/seo/${encodeURIComponent(pageKey)}`, {
    key: `portfolio:seo:${pageKey}`,
    baseURL,
    default: () => ({ data: null }),
  })
}
