export function useApiBase(): string {
  const config = useRuntimeConfig()

  if (import.meta.server && config.apiInternalBase) {
    return String(config.apiInternalBase).replace(/\/+$/, '')
  }

  return String(config.public.apiBase).replace(/\/+$/, '')
}

export function buildApiUrl(path: string, base?: string): string {
  const normalizedBase = (base || useApiBase()).replace(/\/+$/, '')
  const normalizedPath = path.startsWith('/') ? path : `/${path}`

  return `${normalizedBase}${normalizedPath}`
}
