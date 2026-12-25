import type { ApiCollectionResponse, Experience } from '~/types/portfolio'

export function useExperiences() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<Experience, { total: number }>>('/experiences', {
    key: 'portfolio:experiences',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
