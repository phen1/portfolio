<script setup lang="ts">
withDefaults(
  defineProps<{
    accentColor?: string
    headline?: string
  }>(),
  {
    accentColor: '#38BDF8',
    headline: 'PHP Backend Developer',
  }
)
</script>

<template>
  <div class="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-obsidian-850 via-obsidian-900 to-obsidian-950 p-8">
    <svg viewBox="0 0 440 440" fill="none" class="h-full w-full max-w-[380px]">
      <defs>
        <radialGradient id="staticCoreGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" :stop-color="accentColor" stop-opacity="0.32" />
          <stop offset="70%" :stop-color="accentColor" stop-opacity="0.06" />
          <stop offset="100%" stop-color="#07080D" stop-opacity="0" />
        </radialGradient>
      </defs>
      <circle cx="220" cy="220" r="190" fill="url(#staticCoreGlow)" />
      <g class="animate-slow-spin origin-center" style="transform-origin: 220px 220px;">
        <circle cx="220" cy="220" r="168" :stroke="accentColor" stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="7 9" />
        <circle cx="388" cy="220" r="5" :fill="accentColor" />
      </g>
      <circle cx="220" cy="220" r="126" stroke="#E5B567" stroke-opacity="0.35" stroke-width="1" />
      <polygon
        points="220,104 320,162 320,278 220,336 120,278 120,162"
        fill="#0F172A"
        fill-opacity="0.72"
        :stroke="accentColor"
        stroke-width="1.5"
      />
      <polygon
        points="220,142 288,181 288,259 220,298 152,259 152,181"
        fill="none"
        :stroke="accentColor"
        stroke-opacity="0.5"
        stroke-width="1.2"
      />
      <text
        x="220"
        y="214"
        text-anchor="middle"
        fill="#F8FAFC"
        font-family="JetBrains Mono, ui-monospace, monospace"
        font-size="28"
        font-weight="700"
        letter-spacing="5"
      >
        &lt;/&gt;
      </text>
      <text
        x="220"
        y="246"
        text-anchor="middle"
        :fill="accentColor"
        font-family="JetBrains Mono, ui-monospace, monospace"
        font-size="10"
        letter-spacing="3"
      >
        SYSTEMS ARCHITECTURE
      </text>
    </svg>
  </div>
</template>
