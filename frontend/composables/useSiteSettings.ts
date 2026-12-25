import type { ApiResponse, SiteSettings } from '~/types/portfolio'

export function useSiteSettings() {
  const baseURL = useApiBase()

  return useFetch<ApiResponse<SiteSettings | null>>('/site-settings', {
    key: 'portfolio:site-settings',
    baseURL,
    default: () => ({ data: null }),
  })
}
