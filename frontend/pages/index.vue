<script setup lang="ts">
const config = useRuntimeConfig()
const uiStore = useUiStore()
const { prefersReducedMotion } = useMotionPreference()
const pageRoot = ref<HTMLElement | null>(null)

// Fetch all dynamic CMS content in parallel during SSR
const [
  { data: profileRes },
  { data: settingsRes },
  { data: heroRes },
  { data: aboutRes },
  { data: skillsRes },
  { data: experiencesRes },
  { data: projectsRes },
  { data: categoriesRes },
  { data: servicesRes },
  { data: educationsRes },
  { data: certificationsRes },
  { data: testimonialsRes },
  { data: socialLinksRes },
  { data: seoRes },
] = await Promise.all([
  useProfile(),
  useSiteSettings(),
  useHero(),
  useAbout(),
  useSkills(),
  useExperiences(),
  useProjects({ featured: true, perPage: 6 }),
  useProjectCategories(),
  useServices(),
  useEducations(),
  useCertifications(),
  useTestimonials(),
  useSocialLinks(),
  useSeo('home'),
])

const profile = computed(() => profileRes.value?.data ?? null)
const settings = computed(() => settingsRes.value?.data ?? null)
const hero = computed(() => heroRes.value?.data ?? null)
const about = computed(() => aboutRes.value?.data ?? null)
const skills = computed(() => skillsRes.value?.data ?? [])
const skillCategories = computed(() => skillsRes.value?.meta?.categories ?? [])
const experiences = computed(() => experiencesRes.value?.data ?? [])
const projects = computed(() => projectsRes.value?.data ?? [])
const projectCategories = computed(() => categoriesRes.value?.data ?? [])
const services = computed(() => servicesRes.value?.data ?? [])
const educations = computed(() => educationsRes.value?.data ?? [])
const certifications = computed(() => certificationsRes.value?.data ?? [])
const testimonials = computed(() => testimonialsRes.value?.data ?? [])
const socialLinks = computed(() => socialLinksRes.value?.data ?? [])
const seo = computed(() => seoRes.value?.data ?? null)

const siteUrl = String(config.public.siteUrl || 'http://localhost:3010').replace(/\/+$/, '')

// Dynamic SEO & Social Cards from Filament SEO Settings
useSeoMeta({
  title: () => seo.value?.meta_title || settings.value?.site_name || 'PHP Backend Developer Portfolio',
  description: () => seo.value?.meta_description || profile.value?.short_bio || '',
  keywords: () => seo.value?.meta_keywords || undefined,
  robots: () => seo.value?.robots || 'index, follow',
  ogTitle: () => seo.value?.og_title || seo.value?.meta_title || settings.value?.site_name || '',
  ogDescription: () => seo.value?.og_description || seo.value?.meta_description || '',
  ogType: 'website',
  ogUrl: () => seo.value?.canonical_url || `${siteUrl}/`,
  ogImage: () => seo.value?.og_image_url || undefined,
  twitterCard: () => (seo.value?.twitter_card as 'summary' | 'summary_large_image') || 'summary_large_image',
  twitterTitle: () => seo.value?.og_title || seo.value?.meta_title || '',
  twitterDescription: () => seo.value?.og_description || seo.value?.meta_description || '',
  twitterImage: () => seo.value?.og_image_url || undefined,
})

useHead(() => ({
  link: [
    { rel: 'canonical', href: seo.value?.canonical_url || `${siteUrl}/` },
  ],
  script: profile.value
    ? [
        {
          type: 'application/ld+json',
          innerHTML: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Person',
            name: profile.value.full_name,
            jobTitle: profile.value.headline,
            description: profile.value.short_bio,
            url: siteUrl,
            sameAs: socialLinks.value
              .map((item) => item.url)
              .filter((url) => url.startsWith('http://') || url.startsWith('https://')),
          }),
        },
      ]
    : [],
}))

// GSAP ScrollTrigger reveals + Active navigation section observer
onMounted(async () => {
  const sectionIds = ['home', 'about', 'skills', 'experience', 'projects', 'services', 'education', 'testimonials', 'contact']
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible?.target?.id) {
        uiStore.setActiveSection(visible.target.id)
      }
    },
    { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.5] }
  )

  sectionIds.forEach((id) => {
    const el = document.getElementById(id)
    if (el) sectionObserver.observe(el)
  })

  let gsapCtx: { revert: () => void } | null = null

  if (!prefersReducedMotion.value && pageRoot.value) {
    const { gsap } = await import('gsap')
    const { ScrollTrigger } = await import('gsap/ScrollTrigger')
    gsap.registerPlugin(ScrollTrigger)

    gsapCtx = gsap.context(() => {
      const sections = gsap.utils.toArray<HTMLElement>('[data-reveal-section]')
      sections.forEach((section) => {
        const items = section.querySelectorAll('[data-reveal-item]')
        if (items.length === 0) return

        gsap.from(items, {
          y: 26,
          opacity: 0,
          duration: 0.72,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: section,
            start: 'top 82%',
            once: true,
          },
        })
      })
    }, pageRoot.value)
  }

  onUnmounted(() => {
    sectionObserver.disconnect()
    gsapCtx?.revert()
  })
})
</script>

<template>
  <div ref="pageRoot">
    <SectionsHeroSection
      :hero="hero"
      :profile="profile"
      :settings="settings"
      :social-links="socialLinks"
    />

    <SectionsAboutSection
      :about="about"
      :profile="profile"
    />

    <SectionsSkillsSection
      :skills="skills"
      :categories="skillCategories"
    />

    <SectionsExperienceSection
      :experiences="experiences"
    />

    <SectionsFeaturedProjectsSection
      :projects="projects"
      :categories="projectCategories"
    />

    <SectionsServicesSection
      :services="services"
    />

    <SectionsEducationSection
      :educations="educations"
      :certifications="certifications"
      :settings="settings"
    />

    <SectionsTestimonialsSection
      :testimonials="testimonials"
      :settings="settings"
    />

    <SectionsContactSection
      :profile="profile"
      :settings="settings"
      :social-links="socialLinks"
    />
  </div>
</template>
