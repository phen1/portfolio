import { d as defineEventHandler, u as useRuntimeConfig, s as setResponseHeader } from '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';

const sitemap_xml = defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event);
  const siteUrl = String(config.public.siteUrl || "http://localhost:3010").replace(/\/+$/, "");
  const apiBase = String(config.apiInternalBase || config.public.apiBase || "http://127.0.0.1:8000/api/v1").replace(/\/+$/, "");
  let projects = [];
  try {
    const response = await $fetch(`${apiBase}/projects?per_page=50`);
    projects = response.data || [];
  } catch {
    projects = [];
  }
  const nowIso = (/* @__PURE__ */ new Date()).toISOString();
  const urls = [
    { loc: `${siteUrl}/`, lastmod: nowIso, changefreq: "weekly", priority: "1.0" },
    { loc: `${siteUrl}/projects`, lastmod: nowIso, changefreq: "weekly", priority: "0.9" },
    ...projects.map((project) => ({
      loc: `${siteUrl}/projects/${encodeURIComponent(project.slug)}`,
      lastmod: project.updated_at || project.published_at || nowIso,
      changefreq: "monthly",
      priority: "0.8"
    }))
  ];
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
    "</urlset>"
  ].join("\n");
  setResponseHeader(event, "Content-Type", "application/xml; charset=utf-8");
  return xml;
});

export { sitemap_xml as default };
//# sourceMappingURL=sitemap.xml.mjs.map
