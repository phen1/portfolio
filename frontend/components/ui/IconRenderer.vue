<script setup lang="ts">
import {
  Atom,
  Award,
  Braces,
  Briefcase,
  Code2,
  Container,
  Cpu,
  Database,
  ExternalLink,
  FileCode,
  Gauge,
  GitBranch,
  Github,
  Globe,
  GraduationCap,
  Layers,
  LayoutTemplate,
  Linkedin,
  Mail,
  Network,
  Newspaper,
  Palette,
  Plug,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Ticket,
  Trophy,
  Twitter,
  Users,
  Webhook,
  Wrench,
  Zap,
} from 'lucide-vue-next'
import type { Component } from 'vue'

const props = withDefaults(
  defineProps<{
    name?: string | null
    size?: number
    strokeWidth?: number
  }>(),
  {
    name: 'code-2',
    size: 20,
    strokeWidth: 1.75,
  }
)

const iconMap: Record<string, Component> = {
  'atom': Atom,
  'award': Award,
  'braces': Braces,
  'briefcase': Briefcase,
  'code': Code2,
  'code-2': Code2,
  'container': Container,
  'cpu': Cpu,
  'database': Database,
  'external-link': ExternalLink,
  'file-code': FileCode,
  'gauge': Gauge,
  'git-branch': GitBranch,
  'github': Github,
  'globe': Globe,
  'graduation-cap': GraduationCap,
  'layers': Layers,
  'layout-template': LayoutTemplate,
  'linkedin': Linkedin,
  'mail': Mail,
  'email': Mail,
  'network': Network,
  'newspaper': Newspaper,
  'palette': Palette,
  'plug': Plug,
  'server': Server,
  'shield-check': ShieldCheck,
  'sparkles': Sparkles,
  'terminal': Terminal,
  'ticket': Ticket,
  'trophy': Trophy,
  'twitter': Twitter,
  'x': Twitter,
  'users': Users,
  'webhook': Webhook,
  'wrench': Wrench,
  'zap': Zap,
}

const resolvedIcon = computed(() => {
  const key = (props.name || '').toLowerCase().trim()
  return iconMap[key] || Code2
})
</script>

<template>
  <component :is="resolvedIcon" :size="size" :stroke-width="strokeWidth" aria-hidden="true" />
</template>
