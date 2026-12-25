export interface ApiResponse<T> {
  data: T
}

export interface ApiCollectionResponse<T, M = Record<string, unknown>> {
  data: T[]
  meta: M
}

export interface PaginationMeta {
  current_page: number
  last_page: number
  per_page: number
  total: number
  from: number | null
  to: number | null
}

export interface Profile {
  id: number
  full_name: string
  brand_name: string | null
  headline: string
  subheadline: string | null
  short_bio: string | null
  years_of_experience_label: string | null
  location: string | null
  email: string | null
  phone: string | null
  availability_status: string | null
  is_available: boolean
  avatar_url: string | null
  cv_url: string | null
  cv_filename: string | null
  updated_at: string | null
}

export interface SiteSettings {
  id: number
  site_name: string
  site_tagline: string | null
  logo_url: string | null
  favicon_url: string | null
  contact_email: string | null
  contact_phone: string | null
  contact_location: string | null
  footer_description: string | null
  copyright_name: string | null
  enable_3d_effects: boolean
  show_testimonials: boolean
  show_education: boolean
  show_certifications: boolean
  maintenance_mode: boolean
  updated_at: string | null
}

export type ThreeDMode = 'architectural_core' | 'network_lattice' | 'minimal_orbs' | string

export interface HeroSection {
  id: number
  eyebrow_text: string | null
  title: string
  highlighted_title: string | null
  subtitle: string | null
  description: string | null
  primary_cta_label: string
  primary_cta_url: string
  secondary_cta_label: string
  secondary_cta_url: string
  show_cv_button: boolean
  cv_button_label: string
  show_social_links: boolean
  three_d_mode: ThreeDMode
  accent_color: string
  updated_at: string | null
}

export interface AboutStrength {
  title: string
  description: string
}

export interface AboutSection {
  id: number
  section_title: string
  section_subtitle: string | null
  biography: string
  career_background: string | null
  development_philosophy: string | null
  working_approach: string | null
  strengths: AboutStrength[]
  technical_interests: string[]
  profile_image_url: string | null
  updated_at: string | null
}

export interface SkillCategorySummary {
  key: string
  label: string
  count: number
}

export interface Skill {
  id: number
  name: string
  slug: string
  category: string
  category_label: string
  icon: string | null
  proficiency_label: string | null
  proficiency_level: number | null
  description: string | null
  is_featured: boolean
  display_order: number
}

export interface SkillsMeta {
  total: number
  categories: SkillCategorySummary[]
}

export interface Experience {
  id: number
  company_name: string
  job_title: string
  employment_type: string | null
  location: string | null
  start_date: string | null
  end_date: string | null
  is_current: boolean
  period_label: string
  description: string | null
  responsibilities: string[]
  technologies: string[]
  achievements: string[]
  display_order: number
}

export interface ProjectCategory {
  id: number
  name: string
  slug: string
  description: string | null
  icon: string | null
  display_order: number
  projects_count?: number
}

export interface ProjectImage {
  id: number
  image_url: string | null
  caption: string | null
  alt_text: string | null
  display_order: number
}

export interface Project {
  id: number
  title: string
  slug: string
  short_description: string
  full_description: string
  architecture_notes: string | null
  role: string | null
  client_label: string | null
  period_label: string | null
  thumbnail_url: string | null
  technologies: string[]
  live_url: string | null
  github_url: string | null
  is_featured: boolean
  status: string
  published_at: string | null
  display_order: number
  seo: {
    title: string
    description: string
  }
  categories: ProjectCategory[]
  images: ProjectImage[]
  updated_at: string | null
}

export interface Service {
  id: number
  title: string
  slug: string
  short_description: string
  description: string | null
  icon: string | null
  deliverables: string[]
  is_featured: boolean
  display_order: number
}

export interface Education {
  id: number
  institution: string
  degree: string
  field_of_study: string | null
  start_year: string | null
  end_year: string | null
  location: string | null
  description: string | null
  display_order: number
}

export interface Certification {
  id: number
  title: string
  issuer: string
  issue_date: string | null
  expiry_date: string | null
  credential_id: string | null
  credential_url: string | null
  description: string | null
  display_order: number
}

export interface Testimonial {
  id: number
  author_name: string
  author_title: string
  company: string | null
  avatar_url: string | null
  content: string
  display_order: number
}

export interface SocialLink {
  id: number
  platform: string
  label: string
  url: string
  icon: string | null
  display_order: number
}

export interface SeoSetting {
  id: number
  page_key: string
  meta_title: string
  meta_description: string
  meta_keywords: string | null
  og_title: string
  og_description: string
  og_image_url: string | null
  twitter_card: string
  canonical_url: string | null
  robots: string
  updated_at: string | null
}

export interface ContactSubmissionPayload {
  name: string
  email: string
  subject: string
  message: string
  website?: string
  form_started_at?: number
}

export interface ContactSubmissionResponse {
  message: string
  data: {
    id: number
    status: string
    created_at: string | null
  }
}
