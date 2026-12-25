import type { AboutSection, ApiResponse } from '~/types/portfolio'

export function useAbout() {
  const baseURL = useApiBase()

  return useFetch<ApiResponse<AboutSection | null>>('/about', {
    key: 'portfolio:about',
    baseURL,
    default: () => ({ data: null }),
  })
}
