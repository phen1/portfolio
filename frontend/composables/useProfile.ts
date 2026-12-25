import type { ApiResponse, Profile } from '~/types/portfolio'

export function useProfile() {
  const baseURL = useApiBase()

  return useFetch<ApiResponse<Profile | null>>('/profile', {
    key: 'portfolio:profile',
    baseURL,
    default: () => ({ data: null }),
  })
}
