import { b as useRoute, d as createError, _ as __nuxt_component_0, u as useRuntimeConfig } from "../server.mjs";
import { defineComponent, ref, computed, mergeProps, unref, useSSRContext, withAsyncContext, withCtx, createVNode } from "vue";
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderClass, ssrRenderTeleport } from "vue/server-renderer";
import { Maximize2, ChevronLeft, ChevronRight, X, ArrowLeft, ExternalLink, Github, Layers, UserCheck, Calendar } from "lucide-vue-next";
import { s as sanitizeRichHtml } from "./sanitize-3BYVDiTM.js";
import { b as useProject } from "./useProjects-Us2rM8tN.js";
import { b as useSeoMeta, c as useHead } from "./useApi-D_lzBC4_.js";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/ofetch/dist/node.mjs";
import "#internal/nuxt/paths";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/hookable/dist/index.mjs";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/unctx/dist/index.mjs";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/h3/dist/index.mjs";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/ufo/dist/index.mjs";
import "pinia";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/defu/dist/defu.mjs";
import "vue-router";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/klona/dist/index.mjs";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/@unhead/vue/dist/index.mjs";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/ohash/dist/index.mjs";
import "@vue/shared";
import "/home/houlim/Documents/Projects/Portfolio/frontend/node_modules/perfect-debounce/dist/index.mjs";
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ProjectGallery",
  __ssrInlineRender: true,
  props: {
    images: {},
    projectTitle: {}
  },
  setup(__props) {
    const props = __props;
    const selectedIndex = ref(0);
    const lightboxOpen = ref(false);
    const currentImage = computed(() => props.images[selectedIndex.value] ?? null);
    return (_ctx, _push, _parent, _attrs) => {
      if (__props.images.length > 0) {
        _push(`<div${ssrRenderAttrs(mergeProps({ class: "space-y-4" }, _attrs))}><div class="glass-surface group relative overflow-hidden rounded-3xl p-3"><div class="relative aspect-[16/9] overflow-hidden rounded-2xl bg-obsidian-950">`);
        if (unref(currentImage)?.image_url) {
          _push(`<img${ssrRenderAttr("src", unref(currentImage).image_url)}${ssrRenderAttr("alt", unref(currentImage).alt_text || `${__props.projectTitle} screenshot ${unref(selectedIndex) + 1}`)} loading="lazy" class="h-full w-full object-cover">`);
        } else {
          _push(`<!---->`);
        }
        _push(`<button type="button" class="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-obsidian-950/80 px-3.5 py-2 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-200">`);
        _push(ssrRenderComponent(unref(Maximize2), { size: 14 }, null, _parent));
        _push(`<span>Expand</span></button>`);
        if (__props.images.length > 1) {
          _push(`<!--[--><button type="button" aria-label="Previous screenshot" class="absolute top-1/2 left-3 -translate-y-1/2 rounded-full border border-white/15 bg-obsidian-950/75 p-2.5 text-white backdrop-blur-md transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300">`);
          _push(ssrRenderComponent(unref(ChevronLeft), { size: 18 }, null, _parent));
          _push(`</button><button type="button" aria-label="Next screenshot" class="absolute top-1/2 right-3 -translate-y-1/2 rounded-full border border-white/15 bg-obsidian-950/75 p-2.5 text-white backdrop-blur-md transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300">`);
          _push(ssrRenderComponent(unref(ChevronRight), { size: 18 }, null, _parent));
          _push(`</button><!--]-->`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (unref(currentImage)?.caption) {
          _push(`<p class="px-3 pt-3 pb-1 text-xs text-slate-400">${ssrInterpolate(unref(currentImage).caption)}</p>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (__props.images.length > 1) {
          _push(`<div class="grid grid-cols-3 gap-3 sm:grid-cols-5"><!--[-->`);
          ssrRenderList(__props.images, (img, idx) => {
            _push(`<button type="button" class="${ssrRenderClass([
              idx === unref(selectedIndex) ? "border-cyanlux-400 ring-2 ring-cyanlux-400/30" : "border-white/10 opacity-65 hover:opacity-100",
              "relative aspect-[16/10] overflow-hidden rounded-xl border transition-all"
            ])}">`);
            if (img.image_url) {
              _push(`<img${ssrRenderAttr("src", img.image_url)}${ssrRenderAttr("alt", img.alt_text || `${__props.projectTitle} thumbnail ${idx + 1}`)} loading="lazy" class="h-full w-full object-cover">`);
            } else {
              _push(`<!---->`);
            }
            _push(`</button>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        ssrRenderTeleport(_push, (_push2) => {
          if (unref(lightboxOpen) && unref(currentImage)?.image_url) {
            _push2(`<div role="dialog" aria-modal="true" class="fixed inset-0 z-[100] flex items-center justify-center bg-obsidian-950/95 p-4 backdrop-blur-xl sm:p-8"><button type="button" aria-label="Close lightbox" class="absolute top-6 right-6 rounded-full border border-white/15 bg-white/10 p-3 text-white transition-colors hover:bg-white/20">`);
            _push2(ssrRenderComponent(unref(X), { size: 20 }, null, _parent));
            _push2(`</button><div class="relative max-h-[88vh] max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-obsidian-900"><img${ssrRenderAttr("src", unref(currentImage).image_url)}${ssrRenderAttr("alt", unref(currentImage).alt_text || __props.projectTitle)} class="max-h-[80vh] w-auto object-contain">`);
            if (unref(currentImage).caption) {
              _push2(`<p class="border-t border-white/10 px-5 py-3 text-center text-xs text-slate-300">${ssrInterpolate(unref(currentImage).caption)}</p>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div>`);
          } else {
            _push2(`<!---->`);
          }
        }, "body", false, _parent);
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/projects/ProjectGallery.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "[slug]",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const route = useRoute();
    const config = useRuntimeConfig();
    const slug = computed(() => String(route.params.slug || ""));
    const { data: projectRes, error } = ([__temp, __restore] = withAsyncContext(() => useProject(slug)), __temp = await __temp, __restore(), __temp);
    if (error.value || !projectRes.value?.data) {
      throw createError({
        statusCode: 404,
        statusMessage: "This project is unavailable or has not been published."
      });
    }
    const project = computed(() => projectRes.value.data);
    const safeFullDescription = computed(() => sanitizeRichHtml(project.value.full_description));
    const siteUrl = String(config.public.siteUrl || "http://localhost:3010").replace(/\/+$/, "");
    const canonicalUrl = computed(() => `${siteUrl}/projects/${encodeURIComponent(project.value.slug)}`);
    useSeoMeta({
      title: () => `${project.value.seo.title} | Projects`,
      description: () => project.value.seo.description,
      ogTitle: () => project.value.seo.title,
      ogDescription: () => project.value.seo.description,
      ogType: "article",
      ogUrl: () => canonicalUrl.value,
      ogImage: () => project.value.thumbnail_url || void 0,
      twitterCard: "summary_large_image",
      twitterTitle: () => project.value.seo.title,
      twitterDescription: () => project.value.seo.description,
      twitterImage: () => project.value.thumbnail_url || void 0
    });
    useHead(() => ({
      link: [{ rel: "canonical", href: canonicalUrl.value }],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.value.title,
            description: project.value.short_description,
            url: canonicalUrl.value,
            image: project.value.thumbnail_url || void 0,
            keywords: (project.value.technologies || []).join(", ")
          })
        }
      ]
    }));
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0;
      const _component_ProjectsProjectGallery = _sfc_main$1;
      _push(`<article${ssrRenderAttrs(mergeProps({ class: "pt-32 pb-24 sm:pt-36" }, _attrs))}><div class="section-shell"><div class="mb-8 flex flex-wrap items-center justify-between gap-4">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/projects",
        class: "inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-cyanlux-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ArrowLeft), { size: 14 }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>All Projects</span>`);
          } else {
            return [
              createVNode(unref(ArrowLeft), { size: 14 }),
              createVNode("span", null, "All Projects")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<div class="flex flex-wrap gap-2"><!--[-->`);
      ssrRenderList(unref(project).categories, (cat) => {
        _push(`<span class="eyebrow-pill">${ssrInterpolate(cat.name)}</span>`);
      });
      _push(`<!--]--></div></div><header class="max-w-4xl"><h1 class="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">${ssrInterpolate(unref(project).title)}</h1><p class="mt-5 text-base leading-relaxed text-slate-300 sm:text-xl">${ssrInterpolate(unref(project).short_description)}</p><div class="mt-8 flex flex-wrap items-center gap-3">`);
      if (unref(project).live_url) {
        _push(`<a${ssrRenderAttr("href", unref(project).live_url)} target="_blank" rel="noopener noreferrer" class="btn-primary"><span>Open Live Project</span>`);
        _push(ssrRenderComponent(unref(ExternalLink), { size: 16 }, null, _parent));
        _push(`</a>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(project).github_url) {
        _push(`<a${ssrRenderAttr("href", unref(project).github_url)} target="_blank" rel="noopener noreferrer" class="btn-secondary">`);
        _push(ssrRenderComponent(unref(Github), { size: 16 }, null, _parent));
        _push(`<span>View Source</span></a>`);
      } else {
        _push(`<!---->`);
      }
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/#contact",
        class: "btn-ghost border border-white/10"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>Discuss a Similar System</span>`);
          } else {
            return [
              createVNode("span", null, "Discuss a Similar System")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></header>`);
      if (unref(project).thumbnail_url) {
        _push(`<div class="glass-surface mt-12 overflow-hidden rounded-[2rem] p-3"><div class="aspect-[16/9] overflow-hidden rounded-[1.45rem] bg-obsidian-950"><img${ssrRenderAttr("src", unref(project).thumbnail_url)}${ssrRenderAttr("alt", unref(project).title)} class="h-full w-full object-cover"></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="mt-12 grid gap-8 lg:grid-cols-12"><div class="space-y-8 lg:col-span-8"><div class="glass-surface rounded-3xl p-7 sm:p-10"><p class="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300"> Overview &amp; Engineering Scope </p><div class="editorial-prose text-base">${unref(safeFullDescription) ?? ""}</div></div>`);
      if (unref(project).architecture_notes) {
        _push(`<div class="glass-surface rounded-3xl p-7 sm:p-9"><div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-champagne-300">`);
        _push(ssrRenderComponent(unref(Layers), { size: 15 }, null, _parent));
        _push(`<span>Architecture Notes</span></div><p class="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">${ssrInterpolate(unref(project).architecture_notes)}</p></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(project).images && unref(project).images.length > 0) {
        _push(`<div><h2 class="mb-4 font-display text-2xl font-bold text-white"> Screenshots &amp; System Views </h2>`);
        _push(ssrRenderComponent(_component_ProjectsProjectGallery, {
          images: unref(project).images,
          "project-title": unref(project).title
        }, null, _parent));
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><aside class="space-y-6 lg:col-span-4"><div class="glass-surface rounded-3xl p-6 sm:p-7"><p class="font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300"> Project Metadata </p><dl class="mt-5 space-y-4 divide-y divide-white/[0.07]">`);
      if (unref(project).role) {
        _push(`<div class="pt-1"><dt class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">`);
        _push(ssrRenderComponent(unref(UserCheck), { size: 12 }, null, _parent));
        _push(`<span>Role</span></dt><dd class="mt-1 text-sm font-medium text-white">${ssrInterpolate(unref(project).role)}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(project).client_label) {
        _push(`<div class="pt-4"><dt class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500"> Domain / Context </dt><dd class="mt-1 text-sm font-medium text-white">${ssrInterpolate(unref(project).client_label)}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(project).period_label) {
        _push(`<div class="pt-4"><dt class="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">`);
        _push(ssrRenderComponent(unref(Calendar), { size: 12 }, null, _parent));
        _push(`<span>Timeline</span></dt><dd class="mt-1 text-sm font-medium text-white">${ssrInterpolate(unref(project).period_label)}</dd></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</dl></div>`);
      if (unref(project).technologies && unref(project).technologies.length > 0) {
        _push(`<div class="glass-surface rounded-3xl p-6 sm:p-7"><p class="font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300"> Technologies Used </p><div class="mt-4 flex flex-wrap gap-2"><!--[-->`);
        ssrRenderList(unref(project).technologies, (tech) => {
          _push(`<span class="rounded-xl border border-white/10 bg-obsidian-950/75 px-3 py-1.5 font-mono text-xs text-slate-200">${ssrInterpolate(tech)}</span>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</aside></div></div></article>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/[slug].vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=_slug_-Crhck-ah.js.map
