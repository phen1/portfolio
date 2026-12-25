<script setup lang="ts">
import type { Skill, SkillCategorySummary } from '~/types/portfolio'

const props = defineProps<{
  skills: Skill[]
  categories: SkillCategorySummary[]
}>()

const activeCategory = ref<string>('all')

const availableCategories = computed(() => {
  const withItems = props.categories.filter((cat) => cat.count > 0)
  return [
    { key: 'all', label: 'All Technologies', count: props.skills.length },
    ...withItems,
  ]
})

const filteredSkills = computed(() => {
  if (activeCategory.value === 'all') {
    return props.skills
  }

  return props.skills.filter((skill) => skill.category === activeCategory.value)
})
</script>

<template>
  <section id="skills" class="section-spacing relative" data-reveal-section>
    <div class="section-shell">
      <UiSectionHeader
        index="02"
        eyebrow="Technical Capabilities"
        title="Core Stack & Engineering Ecosystem"
        subtitle="Dynamically managed technology stack spanning backend systems, REST APIs, relational & in-memory data stores, DevOps workflows, and modern JavaScript frontends."
      />

      <!-- Interactive Category Filter Tabs -->
      <div
        v-if="availableCategories.length > 1"
        role="tablist"
        aria-label="Filter skills by category"
        class="mb-10 flex flex-wrap gap-2.5"
      >
        <button
          v-for="cat in availableCategories"
          :key="cat.key"
          type="button"
          role="tab"
          :aria-selected="activeCategory === cat.key"
          class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200"
          :class="
            activeCategory === cat.key
              ? 'border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200 shadow-glow-cyan'
              : 'border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white'
          "
          @click="activeCategory = cat.key"
        >
          <span>{{ cat.label }}</span>
          <span
            class="rounded-full px-1.5 py-0.5 font-mono text-[10px]"
            :class="activeCategory === cat.key ? 'bg-cyanlux-400/20 text-cyanlux-200' : 'bg-white/[0.06] text-slate-400'"
          >
            {{ cat.count }}
          </span>
        </button>
      </div>

      <!-- Empty State -->
      <div v-if="filteredSkills.length === 0" class="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400">
        No published skills found for this category yet.
      </div>

      <!-- Skills Grid -->
      <div v-else class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <UiTiltCard
          v-for="skill in filteredSkills"
          :key="skill.id"
          :max-tilt="4"
          class="glass-surface-hover group rounded-2xl p-5 sm:p-6"
          data-reveal-item
        >
          <div class="relative z-20 flex items-start justify-between gap-4">
            <div class="flex items-center gap-3.5">
              <div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/25 bg-gradient-to-br from-cyanlux-400/15 to-obsidian-800 text-cyanlux-300 transition-transform duration-300 group-hover:scale-105">
                <UiIconRenderer :name="skill.icon" :size="20" />
              </div>
              <div>
                <h3 class="font-display text-base font-semibold text-white">
                  {{ skill.name }}
                </h3>
                <p class="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
                  {{ skill.category_label }}
                </p>
              </div>
            </div>

            <span
              v-if="skill.proficiency_label"
              class="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-cyanlux-200"
            >
              {{ skill.proficiency_label }}
            </span>
          </div>

          <p v-if="skill.description" class="relative z-20 mt-4 text-xs leading-relaxed text-slate-400">
            {{ skill.description }}
          </p>

          <!-- Subtle Proficiency Indicator Bar -->
          <div v-if="skill.proficiency_level !== null" class="relative z-20 mt-5">
            <div class="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
              <div
                class="h-full rounded-full bg-gradient-to-r from-cyanlux-400 to-champagne-400 transition-all duration-700"
                :style="{ width: `${Math.min(100, Math.max(0, skill.proficiency_level))}%` }"
              />
            </div>
          </div>
        </UiTiltCard>
      </div>
    </div>
  </section>
</template>
