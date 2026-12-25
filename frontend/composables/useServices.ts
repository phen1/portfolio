import type { ApiCollectionResponse, Service } from '~/types/portfolio'

export function useServices() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<Service, { total: number }>>('/services', {
    key: 'portfolio:services',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
