<script setup lang="ts">
import type { ThreeDMode } from '~/types/portfolio'

const props = withDefaults(
  defineProps<{
    mode?: ThreeDMode
    accentColor?: string
  }>(),
  {
    mode: 'architectural_core',
    accentColor: '#38BDF8',
  }
)

const containerRef = ref<HTMLElement | null>(null)
const hasWebGLError = ref(false)

onMounted(async () => {
  const container = containerRef.value
  if (!container) return

  let THREE: typeof import('three')
  try {
    THREE = await import('three')
  } catch {
    hasWebGLError.value = true
    return
  }

  let renderer: import('three').WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
  } catch {
    hasWebGLError.value = true
    return
  }

  const isMobile = window.innerWidth < 768
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75))
  renderer.setSize(container.clientWidth || 440, container.clientHeight || 440)
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  container.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(
    42,
    (container.clientWidth || 440) / (container.clientHeight || 440),
    0.1,
    100
  )
  camera.position.set(0, 0, 7.2)

  const accent = new THREE.Color(props.accentColor || '#38BDF8')
  const warmAccent = new THREE.Color('#E5B567')

  // Architectural three-point lighting
  const ambientLight = new THREE.AmbientLight(0x8fa8c8, 0.7)
  scene.add(ambientLight)

  const keyLight = new THREE.PointLight(accent, 34, 24)
  keyLight.position.set(4.5, 4.2, 5.5)
  scene.add(keyLight)

  const rimLight = new THREE.PointLight(warmAccent, 18, 22)
  rimLight.position.set(-5.0, -3.2, 3.5)
  scene.add(rimLight)

  const fillLight = new THREE.DirectionalLight(0x6366f1, 1.1)
  fillLight.position.set(-2, 5, -4)
  scene.add(fillLight)

  const rootGroup = new THREE.Group()
  scene.add(rootGroup)

  const orbitingNodes: Array<{ mesh: import('three').Mesh; radius: number; speed: number; offset: number; tiltX: number; tiltZ: number }> = []
  let innerCore: import('three').Mesh | null = null
  let outerLattice: import('three').LineSegments | null = null
  const rings: import('three').Mesh[] = []

  if (props.mode === 'network_lattice') {
    // Distributed Systems Graph Topology
    const nodeCount = isMobile ? 22 : 34
    const nodePositions: import('three').Vector3[] = []
    const nodeGeo = new THREE.SphereGeometry(0.085, 14, 14)
    const nodeMat = new THREE.MeshStandardMaterial({
      color: accent,
      emissive: accent,
      emissiveIntensity: 0.85,
      roughness: 0.25,
      metalness: 0.8,
    })

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount)
      const theta = Math.PI * (1 + Math.sqrt(5)) * i
      const r = 1.65 + (i % 3) * 0.36
      const pos = new THREE.Vector3(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      )
      nodePositions.push(pos)
      const sphere = new THREE.Mesh(nodeGeo, nodeMat)
      sphere.position.copy(pos)
      rootGroup.add(sphere)
    }

    const lineCoords: number[] = []
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        if (nodePositions[i].distanceTo(nodePositions[j]) < 1.55) {
          lineCoords.push(
            nodePositions[i].x, nodePositions[i].y, nodePositions[i].z,
            nodePositions[j].x, nodePositions[j].y, nodePositions[j].z
          )
        }
      }
    }

    const linesGeo = new THREE.BufferGeometry()
    linesGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3))
    const linesMat = new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.42,
    })
    outerLattice = new THREE.LineSegments(linesGeo, linesMat)
    rootGroup.add(outerLattice)

    const coreGeo = new THREE.OctahedronGeometry(0.82, 0)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      emissive: accent,
      emissiveIntensity: 0.16,
      metalness: 0.9,
      roughness: 0.18,
      flatShading: true,
    })
    innerCore = new THREE.Mesh(coreGeo, coreMat)
    rootGroup.add(innerCore)
  } else if (props.mode === 'minimal_orbs') {
    // Sculptural brushed metallic torus knot & rings
    const knotGeo = new THREE.TorusKnotGeometry(1.18, 0.32, isMobile ? 80 : 128, 20)
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x162033,
      emissive: accent,
      emissiveIntensity: 0.12,
      metalness: 0.92,
      roughness: 0.18,
    })
    innerCore = new THREE.Mesh(knotGeo, knotMat)
    rootGroup.add(innerCore)

    const wireGeo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(2.15, 1))
    const wireMat = new THREE.LineBasicMaterial({ color: accent, transparent: true, opacity: 0.28 })
    outerLattice = new THREE.LineSegments(wireGeo, wireMat)
    rootGroup.add(outerLattice)
  } else {
    // Default signature: Architectural Modular Systems Core
    const coreGeo = new THREE.IcosahedronGeometry(1.22, 1)
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x101828,
      emissive: accent,
      emissiveIntensity: 0.14,
      metalness: 0.92,
      roughness: 0.2,
      flatShading: true,
    })
    innerCore = new THREE.Mesh(coreGeo, coreMat)
    rootGroup.add(innerCore)

    const shellEdges = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.78, 1))
    const shellMat = new THREE.LineBasicMaterial({
      color: accent,
      transparent: true,
      opacity: 0.45,
    })
    outerLattice = new THREE.LineSegments(shellEdges, shellMat)
    rootGroup.add(outerLattice)

    // Concentric architectural service rings
    const ringConfigs = [
      { radius: 2.28, tube: 0.016, color: accent, opacity: 0.55, rx: 1.12, ry: 0.35, rz: 0.2 },
      { radius: 2.62, tube: 0.012, color: warmAccent, opacity: 0.42, rx: -0.95, ry: 0.55, rz: -0.3 },
      { radius: 2.92, tube: 0.01, color: 0x94a3b8, opacity: 0.24, rx: 0.45, ry: -1.1, rz: 0.6 },
    ]

    ringConfigs.forEach((cfg, idx) => {
      const ringGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, isMobile ? 64 : 96)
      const ringMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
      })
      const ring = new THREE.Mesh(ringGeo, ringMat)
      ring.rotation.set(cfg.rx, cfg.ry, cfg.rz)
      rootGroup.add(ring)
      rings.push(ring)

      // Orbiting data node along each ring plane
      const nodeGeo = new THREE.SphereGeometry(idx === 0 ? 0.075 : 0.055, 14, 14)
      const nodeMat = new THREE.MeshStandardMaterial({
        color: idx === 1 ? warmAccent : accent,
        emissive: idx === 1 ? warmAccent : accent,
        emissiveIntensity: 1.1,
        roughness: 0.2,
      })
      const node = new THREE.Mesh(nodeGeo, nodeMat)
      rootGroup.add(node)
      orbitingNodes.push({
        mesh: node,
        radius: cfg.radius,
        speed: 0.55 - idx * 0.12,
        offset: idx * 2.1,
        tiltX: cfg.rx,
        tiltZ: cfg.rz,
      })
    })
  }

  // Subtle ambient architectural data dust particles
  const particleCount = isMobile ? 70 : 130
  const particlePositions = new Float32Array(particleCount * 3)
  for (let i = 0; i < particleCount; i++) {
    const r = 3.2 + Math.random() * 2.6
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    particlePositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    particlePositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    particlePositions[i * 3 + 2] = r * Math.cos(phi)
  }
  const particlesGeo = new THREE.BufferGeometry()
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
  const particlesMat = new THREE.PointsMaterial({
    color: accent,
    size: 0.036,
    transparent: true,
    opacity: 0.55,
    sizeAttenuation: true,
  })
  const particles = new THREE.Points(particlesGeo, particlesMat)
  scene.add(particles)

  // Smooth pointer parallax & scroll coupling
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 }
  let scrollFactor = 0

  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect()
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1
    const ny = -(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1)
    pointer.targetX = Math.max(-1, Math.min(1, nx))
    pointer.targetY = Math.max(-1, Math.min(1, ny))
  }

  const onScroll = () => {
    scrollFactor = Math.min(1, window.scrollY / Math.max(window.innerHeight, 1))
  }

  window.addEventListener('pointermove', onPointerMove, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  // Resize observer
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

  // Pause rendering when out of viewport or tab hidden
  let isVisible = true
  let isTabVisible = !document.hidden
  let rafId: number | null = null
  const clock = new THREE.Clock()

  const animate = () => {
    if (!isVisible || !isTabVisible) {
      rafId = null
      return
    }

    rafId = requestAnimationFrame(animate)
    const elapsed = clock.getElapsedTime()

    pointer.x += (pointer.targetX - pointer.x) * 0.055
    pointer.y += (pointer.targetY - pointer.y) * 0.055

    rootGroup.rotation.y = elapsed * 0.22 + pointer.x * 0.42
    rootGroup.rotation.x = Math.sin(elapsed * 0.35) * 0.14 - pointer.y * 0.28 + scrollFactor * 0.35

    if (innerCore) {
      innerCore.rotation.y = -elapsed * 0.32
      innerCore.rotation.z = elapsed * 0.16
    }

    if (outerLattice) {
      outerLattice.rotation.y = elapsed * 0.12
      outerLattice.rotation.x = -elapsed * 0.09
    }

    rings.forEach((ring, idx) => {
      ring.rotation.z += (idx % 2 === 0 ? 0.0025 : -0.002)
    })

    orbitingNodes.forEach((item) => {
      const angle = elapsed * item.speed + item.offset
      const x = Math.cos(angle) * item.radius
      const y = Math.sin(angle) * item.radius * Math.cos(item.tiltX)
      const z = Math.sin(angle) * item.radius * Math.sin(item.tiltX)
      item.mesh.position.set(x, y, z)
    })

    particles.rotation.y = -elapsed * 0.045
    particles.rotation.x = pointer.y * 0.08
    camera.position.z = 7.2 + scrollFactor * 0.85

    renderer.render(scene, camera)
  }

  const startLoop = () => {
    if (rafId === null && isVisible && isTabVisible) {
      clock.start()
      rafId = requestAnimationFrame(animate)
    }
  }

  const intersectionObserver = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting)
      if (isVisible) {
        startLoop()
      }
    },
    { threshold: 0.05 }
  )
  intersectionObserver.observe(container)

  const onVisibilityChange = () => {
    isTabVisible = !document.hidden
    if (isTabVisible) {
      startLoop()
    }
  }
  document.addEventListener('visibilitychange', onVisibilityChange)

  startLoop()

  // Strict WebGL resource disposal on unmount
  onUnmounted(() => {
    if (rafId !== null) {
      cancelAnimationFrame(rafId)
      rafId = null
    }
    window.removeEventListener('pointermove', onPointerMove)
    window.removeEventListener('scroll', onScroll)
    document.removeEventListener('visibilitychange', onVisibilityChange)
    resizeObserver.disconnect()
    intersectionObserver.disconnect()

    scene.traverse((obj) => {
      const meshLike = obj as {
        geometry?: import('three').BufferGeometry
        material?: import('three').Material | import('three').Material[]
      }
      if (meshLike.geometry) {
        meshLike.geometry.dispose()
      }
      if (meshLike.material) {
        if (Array.isArray(meshLike.material)) {
          meshLike.material.forEach((m) => m.dispose())
        } else {
          meshLike.material.dispose()
        }
      }
    })

    renderer.dispose()
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement)
    }
  })
})
</script>

<template>
  <div class="relative h-full w-full">
    <div
      v-if="!hasWebGLError"
      ref="containerRef"
      class="h-full w-full cursor-grab active:cursor-grabbing"
      aria-label="Interactive 3D architectural geometry"
    />
    <ThreeHeroStaticFallback
      v-else
      :accent-color="accentColor"
      headline="Systems Architecture"
    />
  </div>
</template>
