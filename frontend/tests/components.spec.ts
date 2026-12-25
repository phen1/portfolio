import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import { computed, ref } from 'vue'
import TestimonialsSection from '~/components/sections/TestimonialsSection.vue'
import EducationSection from '~/components/sections/EducationSection.vue'
import type { Education, SiteSettings, Testimonial } from '~/types/portfolio'

// Expose Nuxt auto-imported Vue reactivity helpers for direct SFC unit tests
;(globalThis as Record<string, unknown>).computed = computed
;(globalThis as Record<string, unknown>).ref = ref

const baseSettings: SiteSettings = {
  id: 1,
  site_name: 'Portfolio',
  site_tagline: null,
  logo_url: null,
  favicon_url: null,
  contact_email: 'dev@example.com',
  contact_phone: null,
  contact_location: null,
  footer_description: null,
  copyright_name: null,
  enable_3d_effects: true,
  show_testimonials: true,
  show_education: true,
  show_certifications: true,
  maintenance_mode: false,
  updated_at: null,
}

describe('TestimonialsSection', () => {
  it('renders nothing when no real testimonials are published', () => {
    const wrapper = mount(TestimonialsSection, {
      props: {
        testimonials: [],
        settings: baseSettings,
      },
      global: {
        stubs: {
          UiSectionHeader: { template: '<div />' },
        },
      },
    })

    expect(wrapper.find('section').exists()).toBe(false)
  })

  it('renders published testimonials dynamically from API data', () => {
    const testimonials: Testimonial[] = [
      {
        id: 1,
        author_name: 'Engineering Director',
        author_title: 'Director of Engineering',
        company: 'Platform Team',
        avatar_url: null,
        content: 'Reliable Laravel backend engineer with strong database skills.',
        display_order: 1,
      },
    ]

    const wrapper = mount(TestimonialsSection, {
      props: {
        testimonials,
        settings: baseSettings,
      },
      global: {
        stubs: {
          UiSectionHeader: { template: '<h2>Testimonials</h2>' },
        },
      },
    })

    expect(wrapper.find('section').exists()).toBe(true)
    expect(wrapper.text()).toContain('Engineering Director')
    expect(wrapper.text()).toContain('Reliable Laravel backend engineer')
  })
})

describe('EducationSection', () => {
  it('displays dynamic education entries from the API', () => {
    const educations: Education[] = [
      {
        id: 1,
        institution: 'State University',
        degree: 'B.Sc. Computer Science',
        field_of_study: 'Software Engineering',
        start_year: '2015',
        end_year: '2019',
        location: 'City',
        description: null,
        display_order: 1,
      },
    ]

    const wrapper = mount(EducationSection, {
      props: {
        educations,
        certifications: [],
        settings: baseSettings,
      },
      global: {
        stubs: {
          UiSectionHeader: { template: '<h2>Education</h2>' },
        },
      },
    })

    expect(wrapper.text()).toContain('State University')
    expect(wrapper.text()).toContain('B.Sc. Computer Science')
  })
})
