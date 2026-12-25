export function useMotionPreference() {
  const prefersReducedMotion = ref(false)
  const webglSupported = ref(true)

  onMounted(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    prefersReducedMotion.value = mediaQuery.matches

    const onChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion.value = event.matches
    }

    mediaQuery.addEventListener('change', onChange)

    try {
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl')
      webglSupported.value = Boolean(gl)
    } catch {
      webglSupported.value = false
    }

    onUnmounted(() => {
      mediaQuery.removeEventListener('change', onChange)
    })
  })

  return {
    prefersReducedMotion,
    webglSupported,
  }
}
