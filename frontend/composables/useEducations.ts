import type { ApiCollectionResponse, Education } from '~/types/portfolio'

export function useEducations() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<Education, { total: number }>>('/educations', {
    key: 'portfolio:educations',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
