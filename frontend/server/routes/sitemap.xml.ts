import { defineEventHandler, setResponseHeader } from 'h3'
import type { ApiCollectionResponse, Project } from '~/types/portfolio'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const siteUrl = String(config.public.siteUrl || 'http://localhost:3010').replace(/\/+$/, '')
  const apiBase = String(config.apiInternalBase || config.public.apiBase || 'http://127.0.0.1:8000/api/v1').replace(/\/+$/, '')

  let projects: Project[] = []
  try {
    const response = await $fetch<ApiCollectionResponse<Project>>(`${apiBase}/projects?per_page=50`)
    projects = response.data || []
  } catch {
    projects = []
  }

  const nowIso = new Date().toISOString()

  const urls: Array<{ loc: string; lastmod: string; changefreq: string; priority: string }> = [
    { loc: `${siteUrl}/`, lastmod: nowIso, changefreq: 'weekly', priority: '1.0' },
    { loc: `${siteUrl}/projects`, lastmod: nowIso, changefreq: 'weekly', priority: '0.9' },
    ...projects.map((project) => ({
      loc: `${siteUrl}/projects/${encodeURIComponent(project.slug)}`,
      lastmod: project.updated_at || project.published_at || nowIso,
      changefreq: 'monthly',
      priority: '0.8',
    })),
  ]

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map(
      (entry) => `  <url>
    <loc>${entry.loc}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    ),
    '</urlset>',
  ].join('\n')

  setResponseHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return xml
})
