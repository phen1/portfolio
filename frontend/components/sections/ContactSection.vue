<script setup lang="ts">
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from 'lucide-vue-next'
import type { Profile, SiteSettings, SocialLink } from '~/types/portfolio'

const props = defineProps<{
  profile: Profile | null
  settings: SiteSettings | null
  socialLinks: SocialLink[]
}>()

const { prefersReducedMotion, webglSupported } = useMotionPreference()
const LazyAmbientMesh = defineAsyncComponent(() => import('~/components/three/AmbientTopologyCanvas.vue'))

const {
  isSubmitting,
  successMessage,
  generalError,
  fieldErrors,
  submitContact,
} = useContact()

const form = reactive({
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '', // Honeypot field
})

const formStartedAt = ref<number>(Date.now())

onMounted(() => {
  formStartedAt.value = Date.now()
})

const contactEmail = computed(() => props.settings?.contact_email || props.profile?.email || null)
const contactPhone = computed(() => props.settings?.contact_phone || props.profile?.phone || null)
const contactLocation = computed(() => props.settings?.contact_location || props.profile?.location || null)
const show3DAmbient = computed(
  () => props.settings?.enable_3d_effects !== false && webglSupported.value && !prefersReducedMotion.value
)

async function onSubmit() {
  const ok = await submitContact({
    name: form.name,
    email: form.email,
    subject: form.subject,
    message: form.message,
    website: form.website,
    form_started_at: formStartedAt.value,
  })

  if (ok) {
    form.name = ''
    form.email = ''
    form.subject = ''
    form.message = ''
    form.website = ''
    formStartedAt.value = Date.now()
  }
}
</script>

<template>
  <section id="contact" class="section-spacing relative overflow-hidden" data-reveal-section>
    <!-- Subtle Lazy-Loaded Three.js Ambient Topology Layer -->
    <div class="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">
      <ClientOnly>
        <LazyAmbientMesh v-if="show3DAmbient" />
      </ClientOnly>
    </div>

    <div class="section-shell relative z-10">
      <UiSectionHeader
        index="08"
        eyebrow="Initiate Conversation"
        title="Let’s Architect Your Next System"
        subtitle="Have a backend architecture challenge, API integration, performance bottleneck, or engineering opportunity? Send a message directly into my inbox."
      />

      <div class="grid gap-8 lg:grid-cols-12">
        <!-- Contact Channels Column -->
        <div class="space-y-5 lg:col-span-5" data-reveal-item>
          <div class="glass-surface rounded-3xl p-7 sm:p-8">
            <p class="font-mono text-[11px] uppercase tracking-[0.2em] text-cyanlux-300">
              Direct Channels
            </p>
            <h3 class="mt-3 font-display text-2xl font-bold text-white">
              Direct & Reliable Communication
            </h3>
            <p class="mt-3 text-sm leading-relaxed text-slate-400">
              All inquiries submitted through this form are validated and persisted securely through the Laravel REST API and reviewed in the Filament inbox.
            </p>

            <div class="mt-7 space-y-4">
              <a
                v-if="contactEmail"
                :href="`mailto:${contactEmail}`"
                class="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-cyanlux-400/40 hover:bg-cyanlux-400/[0.06]"
              >
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/30 bg-cyanlux-400/10 text-cyanlux-300">
                  <Mail :size="18" />
                </span>
                <div class="min-w-0">
                  <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Email</p>
                  <p class="truncate text-sm font-medium text-white">{{ contactEmail }}</p>
                </div>
              </a>

              <a
                v-if="contactPhone"
                :href="`tel:${contactPhone}`"
                class="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-cyanlux-400/40 hover:bg-cyanlux-400/[0.06]"
              >
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/30 bg-cyanlux-400/10 text-cyanlux-300">
                  <Phone :size="18" />
                </span>
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Phone</p>
                  <p class="text-sm font-medium text-white">{{ contactPhone }}</p>
                </div>
              </a>

              <div
                v-if="contactLocation"
                class="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"
              >
                <span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">
                  <MapPin :size="18" />
                </span>
                <div>
                  <p class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Location</p>
                  <p class="text-sm font-medium text-white">{{ contactLocation }}</p>
                </div>
              </div>
            </div>

            <div v-if="socialLinks.length > 0" class="mt-7 border-t border-white/[0.08] pt-6">
              <p class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                Social Profiles
              </p>
              <div class="mt-3.5 flex flex-wrap gap-2.5">
                <a
                  v-for="link in socialLinks"
                  :key="link.id"
                  :href="link.url"
                  :target="link.url.startsWith('mailto:') ? undefined : '_blank'"
                  :rel="link.url.startsWith('mailto:') ? undefined : 'noopener noreferrer'"
                  class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-cyanlux-400/50 hover:bg-cyanlux-400/10 hover:text-cyanlux-200"
                >
                  <UiIconRenderer :name="link.icon || link.platform" :size="15" />
                  <span>{{ link.label }}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Validated Form Column -->
        <div class="lg:col-span-7" data-reveal-item>
          <form
            novalidate
            class="glass-surface rounded-3xl p-7 sm:p-9"
            @submit.prevent="onSubmit"
          >
            <!-- Honeypot field (hidden from assistive tech & human users) -->
            <div class="hidden" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input
                id="contact-website"
                v-model="form.website"
                type="text"
                name="website"
                tabindex="-1"
                autocomplete="off"
              >
            </div>

            <!-- Feedback Banners -->
            <div
              v-if="successMessage"
              role="status"
              class="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-sm text-emerald-200"
            >
              <CheckCircle2 :size="18" class="mt-0.5 shrink-0 text-emerald-400" />
              <span>{{ successMessage }}</span>
            </div>

            <div
              v-if="generalError"
              role="alert"
              class="mb-6 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-400/10 p-4 text-sm text-rose-200"
            >
              <AlertCircle :size="18" class="mt-0.5 shrink-0 text-rose-400" />
              <span>{{ generalError }}</span>
            </div>

            <div class="grid gap-5 sm:grid-cols-2">
              <div>
                <label for="contact-name" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  v-model="form.name"
                  type="text"
                  required
                  autocomplete="name"
                  placeholder="Alex Morgan"
                  class="mt-2 w-full rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"
                  :class="fieldErrors.name ? 'border-rose-400/70' : 'border-white/10 focus:border-cyanlux-400/60'"
                >
                <p v-if="fieldErrors.name" class="mt-1.5 text-xs text-rose-300">
                  {{ fieldErrors.name }}
                </p>
              </div>

              <div>
                <label for="contact-email" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  v-model="form.email"
                  type="email"
                  required
                  autocomplete="email"
                  placeholder="you@company.com"
                  class="mt-2 w-full rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"
                  :class="fieldErrors.email ? 'border-rose-400/70' : 'border-white/10 focus:border-cyanlux-400/60'"
                >
                <p v-if="fieldErrors.email" class="mt-1.5 text-xs text-rose-300">
                  {{ fieldErrors.email }}
                </p>
              </div>
            </div>

            <div class="mt-5">
              <label for="contact-subject" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                Subject *
              </label>
              <input
                id="contact-subject"
                v-model="form.subject"
                type="text"
                required
                placeholder="Laravel API project, consultation, or engineering role"
                class="mt-2 w-full rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"
                :class="fieldErrors.subject ? 'border-rose-400/70' : 'border-white/10 focus:border-cyanlux-400/60'"
              >
              <p v-if="fieldErrors.subject" class="mt-1.5 text-xs text-rose-300">
                {{ fieldErrors.subject }}
              </p>
            </div>

            <div class="mt-5">
              <label for="contact-message" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300">
                Message *
              </label>
              <textarea
                id="contact-message"
                v-model="form.message"
                rows="5"
                required
                placeholder="Share your goals, technical stack, timeline, or how I can help..."
                class="mt-2 w-full resize-y rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"
                :class="fieldErrors.message ? 'border-rose-400/70' : 'border-white/10 focus:border-cyanlux-400/60'"
              />
              <p v-if="fieldErrors.message" class="mt-1.5 text-xs text-rose-300">
                {{ fieldErrors.message }}
              </p>
            </div>

            <div class="mt-7 flex flex-wrap items-center justify-between gap-4">
              <p class="font-mono text-[11px] text-slate-500">
                Protected by server validation & rate limiting.
              </p>

              <button
                type="submit"
                :disabled="isSubmitting"
                class="btn-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Loader2 v-if="isSubmitting" :size="16" class="animate-spin" />
                <Send v-else :size="15" />
                <span>{{ isSubmitting ? 'Sending...' : 'Send Message' }}</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </section>
</template>
