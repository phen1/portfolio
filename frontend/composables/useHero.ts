import type { ApiResponse, HeroSection } from '~/types/portfolio'

export function useHero() {
  const baseURL = useApiBase()

  return useFetch<ApiResponse<HeroSection | null>>('/hero', {
    key: 'portfolio:hero',
    baseURL,
    default: () => ({ data: null }),
  })
}
