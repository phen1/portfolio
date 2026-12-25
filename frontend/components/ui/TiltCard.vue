<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    maxTilt?: number
    spotlight?: boolean
  }>(),
  {
    maxTilt: 6,
    spotlight: true,
  }
)

const cardRef = ref<HTMLElement | null>(null)
const rotateX = ref(0)
const rotateY = ref(0)
const mouseX = ref(50)
const mouseY = ref(50)
const isHovered = ref(false)
const { prefersReducedMotion } = useMotionPreference()

function handlePointerMove(event: PointerEvent) {
  if (prefersReducedMotion.value || event.pointerType === 'touch' || !cardRef.value) {
    return
  }

  const rect = cardRef.value.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width
  const y = (event.clientY - rect.top) / rect.height

  mouseX.value = Math.round(x * 100)
  mouseY.value = Math.round(y * 100)
  rotateY.value = (x - 0.5) * props.maxTilt * 2
  rotateX.value = (0.5 - y) * props.maxTilt * 2
  isHovered.value = true
}

function handlePointerLeave() {
  rotateX.value = 0
  rotateY.value = 0
  isHovered.value = false
}

const cardStyle = computed(() => {
  if (prefersReducedMotion.value || (!isHovered.value && rotateX.value === 0 && rotateY.value === 0)) {
    return {}
  }

  return {
    transform: `perspective(1000px) rotateX(${rotateX.value.toFixed(2)}deg) rotateY(${rotateY.value.toFixed(2)}deg) translateZ(0)`,
  }
})

const spotlightStyle = computed(() => ({
  background: `radial-gradient(420px circle at ${mouseX.value}% ${mouseY.value}%, rgba(56, 189, 248, 0.14), transparent 60%)`,
}))
</script>

<template>
  <div
    ref="cardRef"
    class="tilt-card relative overflow-hidden"
    :style="cardStyle"
    @pointermove="handlePointerMove"
    @pointerleave="handlePointerLeave"
  >
    <div
      v-if="spotlight"
      class="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
      :class="isHovered ? 'opacity-100' : 'opacity-0'"
      :style="spotlightStyle"
      aria-hidden="true"
    />
    <slot />
  </div>
</template>
