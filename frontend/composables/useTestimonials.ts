import type { ApiCollectionResponse, Testimonial } from '~/types/portfolio'

export function useTestimonials() {
  const baseURL = useApiBase()

  return useFetch<ApiCollectionResponse<Testimonial, { total: number }>>('/testimonials', {
    key: 'portfolio:testimonials',
    baseURL,
    default: () => ({ data: [], meta: { total: 0 } }),
  })
}
