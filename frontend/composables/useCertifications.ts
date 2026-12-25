import type { ApiCollectionResponse, Certification } from '~/types/portfolio'

export function useCertifications() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<Certification, { total: number }>>('/certifications', {
    key: 'portfolio:certifications',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
