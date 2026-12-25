<script setup lang="ts">
const containerRef = ref<HTMLElement | null>(null)

onMounted(async () => {
  const container = containerRef.value
  if (!container) return

  let THREE: typeof import('three')
  try {
    THREE = await import('three')
  } catch {
    return
  }

  let renderer: import('three').WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'low-power',
    })
  } catch {
    return
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.25))
  renderer.setSize(container.clientWidth || 800, container.clientHeight || 400)
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(
    55,
    (container.clientWidth || 800) / (container.clientHeight || 400),
    0.1,
    100
  )
  camera.position.set(0, 3.6, 8.2)
  camera.lookAt(0, 0, 0)

  const planeGeo = new THREE.PlaneGeometry(24, 14, 28, 18)
  planeGeo.rotateX(-Math.PI / 2.2)

  const posAttr = planeGeo.attributes.position as import('three').BufferAttribute
  const initialY = new Float32Array(posAttr.count)
  for (let i = 0; i < posAttr.count; i++) {
    initialY[i] = posAttr.getY(i)
  }

  const planeMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    wireframe: true,
    transparent: true,
    opacity: 0.14,
  })
  const mesh = new THREE.Mesh(planeGeo, planeMat)
  mesh.position.y = -1.6
  scene.add(mesh)

  const resizeObserver = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (!entry) return
    const width = Math.max(1, entry.contentRect.width)
    const height = Math.max(1, entry.contentRect.height)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer.setSize(width, height)
  })
  resizeObserver.observe(container)

  let isVisible = false
  let rafId: number | null = null
  const clock = new THREE.Clock()

  const animate = () => {
    if (!isVisible || document.hidden) {
      rafId = null
      return
    }

    rafId = requestAnimationFrame(animate)
    const t = clock.getElapsedTime() * 0.65

    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i)
      const z = posAttr.getZ(i)
      const wave = Math.sin(x * 0.4 + t) * 0.28 + Math.cos(z * 0.45 + t * 0.8) * 0.22
      posAttr.setY(i, initialY[i] + wave)
    }
    posAttr.needsUpdate = true

    renderer.render(scene, camera)
  }

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting)
      if (isVisible && rafId === null) {
        rafId = requestAnimationFrame(animate)
      }
    },
    { threshold: 0.01 }
  )
  intersectionObserver.observe(container)

  onUnmounted(() => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    planeGeo.dispose()
    planeMat.dispose()
    renderer.dispose()
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement)
    }
  })
})
</script>

<template>
  <div ref="containerRef" class="h-full w-full" aria-hidden="true" />
</template>
