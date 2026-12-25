
import type { DefineComponent, SlotsType } from 'vue'
type IslandComponent<T> = DefineComponent<{}, {refresh: () => Promise<void>}, {}, {}, {}, {}, {}, {}, {}, {}, {}, {}, SlotsType<{ fallback: { error: unknown } }>> & T

type HydrationStrategies = {
  hydrateOnVisible?: IntersectionObserverInit | true
  hydrateOnIdle?: number | true
  hydrateOnInteraction?: keyof HTMLElementEventMap | Array<keyof HTMLElementEventMap> | true
  hydrateOnMediaQuery?: string
  hydrateAfter?: number
  hydrateWhen?: boolean
  hydrateNever?: true
}
type LazyComponent<T> = DefineComponent<HydrationStrategies, {}, {}, {}, {}, {}, {}, { hydrated: () => void }> & T


export const LayoutSiteFooter: typeof import("../components/layout/SiteFooter.vue")['default']
export const LayoutSiteNavbar: typeof import("../components/layout/SiteNavbar.vue")['default']
export const ProjectsProjectCard: typeof import("../components/projects/ProjectCard.vue")['default']
export const ProjectsProjectGallery: typeof import("../components/projects/ProjectGallery.vue")['default']
export const SectionsAboutSection: typeof import("../components/sections/AboutSection.vue")['default']
export const SectionsContactSection: typeof import("../components/sections/ContactSection.vue")['default']
export const SectionsEducationSection: typeof import("../components/sections/EducationSection.vue")['default']
export const SectionsExperienceSection: typeof import("../components/sections/ExperienceSection.vue")['default']
export const SectionsFeaturedProjectsSection: typeof import("../components/sections/FeaturedProjectsSection.vue")['default']
export const SectionsHeroSection: typeof import("../components/sections/HeroSection.vue")['default']
export const SectionsServicesSection: typeof import("../components/sections/ServicesSection.vue")['default']
export const SectionsSkillsSection: typeof import("../components/sections/SkillsSection.vue")['default']
export const SectionsTestimonialsSection: typeof import("../components/sections/TestimonialsSection.vue")['default']
export const ThreeAmbientTopologyCanvas: typeof import("../components/three/AmbientTopologyCanvas.vue")['default']
export const ThreeHeroArchitectureCanvas: typeof import("../components/three/HeroArchitectureCanvas.vue")['default']
export const ThreeHeroStaticFallback: typeof import("../components/three/HeroStaticFallback.vue")['default']
export const UiIconRenderer: typeof import("../components/ui/IconRenderer.vue")['default']
export const UiSectionHeader: typeof import("../components/ui/SectionHeader.vue")['default']
export const UiSkeletonBlock: typeof import("../components/ui/SkeletonBlock.vue")['default']
export const UiTiltCard: typeof import("../components/ui/TiltCard.vue")['default']
export const NuxtWelcome: typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']
export const NuxtLayout: typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']
export const NuxtErrorBoundary: typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']
export const ClientOnly: typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']
export const DevOnly: typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']
export const ServerPlaceholder: typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']
export const NuxtLink: typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']
export const NuxtLoadingIndicator: typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']
export const NuxtTime: typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']
export const NuxtRouteAnnouncer: typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']
export const NuxtImg: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']
export const NuxtPicture: typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']
export const NuxtPage: typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']
export const NoScript: typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']
export const Link: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']
export const Base: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']
export const Title: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']
export const Meta: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']
export const Style: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']
export const Head: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']
export const Html: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']
export const Body: typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']
export const NuxtIsland: typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']
export const LazyLayoutSiteFooter: LazyComponent<typeof import("../components/layout/SiteFooter.vue")['default']>
export const LazyLayoutSiteNavbar: LazyComponent<typeof import("../components/layout/SiteNavbar.vue")['default']>
export const LazyProjectsProjectCard: LazyComponent<typeof import("../components/projects/ProjectCard.vue")['default']>
export const LazyProjectsProjectGallery: LazyComponent<typeof import("../components/projects/ProjectGallery.vue")['default']>
export const LazySectionsAboutSection: LazyComponent<typeof import("../components/sections/AboutSection.vue")['default']>
export const LazySectionsContactSection: LazyComponent<typeof import("../components/sections/ContactSection.vue")['default']>
export const LazySectionsEducationSection: LazyComponent<typeof import("../components/sections/EducationSection.vue")['default']>
export const LazySectionsExperienceSection: LazyComponent<typeof import("../components/sections/ExperienceSection.vue")['default']>
export const LazySectionsFeaturedProjectsSection: LazyComponent<typeof import("../components/sections/FeaturedProjectsSection.vue")['default']>
export const LazySectionsHeroSection: LazyComponent<typeof import("../components/sections/HeroSection.vue")['default']>
export const LazySectionsServicesSection: LazyComponent<typeof import("../components/sections/ServicesSection.vue")['default']>
export const LazySectionsSkillsSection: LazyComponent<typeof import("../components/sections/SkillsSection.vue")['default']>
export const LazySectionsTestimonialsSection: LazyComponent<typeof import("../components/sections/TestimonialsSection.vue")['default']>
export const LazyThreeAmbientTopologyCanvas: LazyComponent<typeof import("../components/three/AmbientTopologyCanvas.vue")['default']>
export const LazyThreeHeroArchitectureCanvas: LazyComponent<typeof import("../components/three/HeroArchitectureCanvas.vue")['default']>
export const LazyThreeHeroStaticFallback: LazyComponent<typeof import("../components/three/HeroStaticFallback.vue")['default']>
export const LazyUiIconRenderer: LazyComponent<typeof import("../components/ui/IconRenderer.vue")['default']>
export const LazyUiSectionHeader: LazyComponent<typeof import("../components/ui/SectionHeader.vue")['default']>
export const LazyUiSkeletonBlock: LazyComponent<typeof import("../components/ui/SkeletonBlock.vue")['default']>
export const LazyUiTiltCard: LazyComponent<typeof import("../components/ui/TiltCard.vue")['default']>
export const LazyNuxtWelcome: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/welcome.vue")['default']>
export const LazyNuxtLayout: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-layout")['default']>
export const LazyNuxtErrorBoundary: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-error-boundary.vue")['default']>
export const LazyClientOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/client-only")['default']>
export const LazyDevOnly: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/dev-only")['default']>
export const LazyServerPlaceholder: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/server-placeholder")['default']>
export const LazyNuxtLink: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-link")['default']>
export const LazyNuxtLoadingIndicator: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-loading-indicator")['default']>
export const LazyNuxtTime: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-time.vue")['default']>
export const LazyNuxtRouteAnnouncer: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-route-announcer")['default']>
export const LazyNuxtImg: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtImg']>
export const LazyNuxtPicture: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-stubs")['NuxtPicture']>
export const LazyNuxtPage: LazyComponent<typeof import("../node_modules/nuxt/dist/pages/runtime/page")['default']>
export const LazyNoScript: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['NoScript']>
export const LazyLink: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Link']>
export const LazyBase: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Base']>
export const LazyTitle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Title']>
export const LazyMeta: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Meta']>
export const LazyStyle: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Style']>
export const LazyHead: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Head']>
export const LazyHtml: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Html']>
export const LazyBody: LazyComponent<typeof import("../node_modules/nuxt/dist/head/runtime/components")['Body']>
export const LazyNuxtIsland: LazyComponent<typeof import("../node_modules/nuxt/dist/app/components/nuxt-island")['default']>

export const componentNames: string[]
