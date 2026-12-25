<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const handleClearError = () => clearError({ redirect: '/' })
</script>

<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-obsidian-900 px-6 text-center text-slate-100">
    <div class="glass-surface max-w-lg rounded-3xl p-10">
      <p class="font-mono text-xs uppercase tracking-[0.25em] text-cyanlux-300">
        HTTP {{ props.error?.statusCode || 500 }}
      </p>
      <h1 class="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
        {{ props.error?.statusCode === 404 ? 'Page Not Found' : 'Something Went Wrong' }}
      </h1>
      <p class="mt-4 text-sm leading-relaxed text-slate-400">
        {{ props.error?.statusMessage || 'The resource you requested is unavailable or has been moved.' }}
      </p>
      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" class="btn-primary" @click="handleClearError">
          Return Home
        </button>
        <NuxtLink to="/projects" class="btn-secondary" @click="clearError()">
          Browse Projects
        </NuxtLink>
      </div>
    </div>
  </div>
</template>
