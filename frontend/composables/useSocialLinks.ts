import type { ApiCollectionResponse, SocialLink } from '~/types/portfolio'

export function useSocialLinks() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<SocialLink, { total: number }>>('/social-links', {
    key: 'portfolio:social-links',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
