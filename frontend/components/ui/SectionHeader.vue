<script setup lang="ts">
defineProps<{
  index: string
  eyebrow: string
  title: string
  subtitle?: string | null
  align?: 'left' | 'center'
}>()
</script>

<template>
  <div
    class="mb-14 sm:mb-16"
    :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'"
  >
    <div
      class="mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyanlux-300/90"
      :class="align === 'center' ? 'justify-center' : ''"
    >
      <span class="rounded border border-cyanlux-400/30 bg-cyanlux-400/10 px-2 py-0.5 text-[11px] font-semibold text-cyanlux-300">
        {{ index }}
      </span>
      <span class="h-px w-8 bg-gradient-to-r from-cyanlux-400/60 to-transparent" />
      <span>{{ eyebrow }}</span>
    </div>

    <h2 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">
      {{ title }}
    </h2>

    <p v-if="subtitle" class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
      {{ subtitle }}
    </p>
  </div>
</template>
