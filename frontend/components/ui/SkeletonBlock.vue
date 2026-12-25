<script setup lang="ts">
withDefaults(
  defineProps<{
    lines?: number
    height?: string
  }>(),
  {
    lines: 3,
    height: 'h-40',
  }
)
</script>

<template>
  <div class="glass-surface animate-pulse rounded-2xl p-6" :class="height">
    <div class="h-4 w-1/3 rounded bg-white/10" />
    <div v-for="i in lines" :key="i" class="mt-3 h-3 rounded bg-white/[0.06]" :class="i === lines ? 'w-2/3' : 'w-full'" />
  </div>
</template>
