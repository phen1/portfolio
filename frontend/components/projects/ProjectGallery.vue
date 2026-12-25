<script setup lang="ts">
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-vue-next'
import type { ProjectImage } from '~/types/portfolio'

const props = defineProps<{
  images: ProjectImage[]
  projectTitle: string
}>()

const selectedIndex = ref(0)
const lightboxOpen = ref(false)

const currentImage = computed(() => props.images[selectedIndex.value] ?? null)

function nextImage() {
  if (props.images.length <= 1) return
  selectedIndex.value = (selectedIndex.value + 1) % props.images.length
}

function prevImage() {
  if (props.images.length <= 1) return
  selectedIndex.value = (selectedIndex.value - 1 + props.images.length) % props.images.length
}

function onKeydown(event: KeyboardEvent) {
  if (!lightboxOpen.value) return
  if (event.key === 'Escape') lightboxOpen.value = false
  if (event.key === 'ArrowRight') nextImage()
  if (event.key === 'ArrowLeft') prevImage()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
})
</script>

<template>
  <div v-if="images.length > 0" class="space-y-4">
    <!-- Active Screenshot Frame -->
    <div class="glass-surface group relative overflow-hidden rounded-3xl p-3">
      <div class="relative aspect-[16/9] overflow-hidden rounded-2xl bg-obsidian-950">
        <img
          v-if="currentImage?.image_url"
          :src="currentImage.image_url"
          :alt="currentImage.alt_text || `${projectTitle} screenshot ${selectedIndex + 1}`"
          loading="lazy"
          class="h-full w-full object-cover"
        >

        <button
          type="button"
          class="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-950/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-200"
          @click="lightboxOpen = true"
        >
          <Maximize2 :size="14" />
          <span>Expand</span>
        </button>

        <template v-if="images.length > 1">
          <button
            type="button"
            aria-label="Previous screenshot"
            class="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/15 bg-obsidian-950/75 p-2.5 text-white backdrop-blur-md transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
            @click="prevImage"
          >
            <ChevronLeft :size="18" />
          </button>
          <button
            type="button"
            aria-label="Next screenshot"
            class="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/15 bg-obsidian-950/75 p-2.5 text-white backdrop-blur-md transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
            @click="nextImage"
          >
            <ChevronRight :size="18" />
          </button>
        </template>
      </div>

      <p v-if="currentImage?.caption" class="px-3 pt-3 pb-1 text-xs text-slate-400">
        {{ currentImage.caption }}
      </p>
    </div>

    <!-- Thumbnail Strip -->
    <div v-if="images.length > 1" class="grid grid-cols-3 gap-3 sm:grid-cols-5">
      <button
        v-for="(img, idx) in images"
        :key="img.id"
        type="button"
        class="relative aspect-[16/10] overflow-hidden rounded-xl border transition-all"
        :class="
          idx === selectedIndex
            ? 'border-cyanlux-400 ring-2 ring-cyanlux-400/30'
            : 'border-white/10 opacity-65 hover:opacity-100'
        "
        @click="selectedIndex = idx"
      >
        <img
          v-if="img.image_url"
          :src="img.image_url"
          :alt="img.alt_text || `${projectTitle} thumbnail ${idx + 1}`"
          loading="lazy"
          class="h-full w-full object-cover"
        >
      </button>
    </div>

    <!-- Lightbox Modal -->
    <Teleport to="body">
      <div
        v-if="lightboxOpen && currentImage?.image_url"
        role="dialog"
        aria-modal="true"
        class="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian-950/95 p-4 backdrop-blur-xl sm:p-8"
        @click.self="lightboxOpen = false"
      >
        <button
          type="button"
          aria-label="Close lightbox"
          class="absolute top-6 right-6 rounded-full border border-white/15 bg-white/10 p-3 text-white transition-colors hover:bg-white/20"
          @click="lightboxOpen = false"
        >
          <X :size="20" />
        </button>

        <div class="relative max-h-[88vh] max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900">
          <img
            :src="currentImage.image_url"
            :alt="currentImage.alt_text || projectTitle"
            class="max-h-[80vh] w-auto object-contain"
          >
          <p v-if="currentImage.caption" class="border-t border-white/10 px-5 py-3 text-center text-xs text-slate-300">
            {{ currentImage.caption }}
          </p>
        </div>
      </div>
    </Teleport>
  </div>
</template>
