import { b as useRoute, c as useRouter, _ as __nuxt_component_0$1, u as useRuntimeConfig } from './server.mjs';
import { a as useSeo, _ as _sfc_main$2, c as _sfc_main$3 } from './useSeo-B2LqWIZq.mjs';
import { defineComponent, ref, watch, withAsyncContext, computed, mergeProps, withCtx, unref, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderAttr, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual, ssrRenderClass, ssrRenderList, ssrInterpolate } from 'vue/server-renderer';
import { ArrowLeft, Search, ChevronLeft, ChevronRight } from 'lucide-vue-next';
import { u as useProjects, a as useProjectCategories } from './useProjects-Us2rM8tN.mjs';
import { u as useSeoMeta, a as useHead } from './useApi-D_lzBC4_.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';
import 'pinia';
import 'vue-router';
import '@vue/shared';
import 'perfect-debounce';

const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SkeletonBlock",
  __ssrInlineRender: true,
  props: {
    lines: { default: 3 },
    height: { default: "h-40" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["glass-surface animate-pulse rounded-2xl p-6", __props.height]
      }, _attrs))}><div class="h-4 w-1/3 rounded bg-white/10"></div><!--[-->`);
      ssrRenderList(__props.lines, (i) => {
        _push(`<div class="${ssrRenderClass([i === __props.lines ? "w-2/3" : "w-full", "mt-3 h-3 rounded bg-white/[0.06]"])}"></div>`);
      });
      _push(`<!--]--></div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/SkeletonBlock.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const config = useRuntimeConfig();
    const route = useRoute();
    useRouter();
    const selectedCategory = ref(String(route.query.category || ""));
    const searchInput = ref(String(route.query.search || ""));
    const debouncedSearch = ref(searchInput.value);
    const selectedSort = ref(String(route.query.sort || "order"));
    const currentPage = ref(Math.max(1, Number(route.query.page || 1)));
    let searchTimer = null;
    watch(searchInput, (value) => {
      if (searchTimer) clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        debouncedSearch.value = value;
        currentPage.value = 1;
      }, 260);
    });
    watch([selectedCategory, selectedSort], () => {
      currentPage.value = 1;
    });
    watch([selectedCategory, debouncedSearch, selectedSort, currentPage], () => {
      return;
    });
    const [{ data: projectsRes, pending }, { data: categoriesRes }, { data: seoRes }] = ([__temp, __restore] = withAsyncContext(() => Promise.all([
      useProjects({
        category: selectedCategory,
        search: debouncedSearch,
        sort: selectedSort,
        page: currentPage,
        perPage: 9
      }),
      useProjectCategories(),
      useSeo("projects")
    ])), __temp = await __temp, __restore(), __temp);
    const projects = computed(() => {
      var _a, _b;
      return (_b = (_a = projectsRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const meta = computed(() => {
      var _a;
      return (_a = projectsRes.value) == null ? void 0 : _a.meta;
    });
    const categories = computed(() => {
      var _a, _b;
      return (_b = (_a = categoriesRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const seo = computed(() => {
      var _a, _b;
      return (_b = (_a = seoRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const siteUrl = String(config.public.siteUrl || "http://localhost:3010").replace(/\/+$/, "");
    useSeoMeta({
      title: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.meta_title) || "Projects | PHP Backend Developer Portfolio";
      },
      description: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.meta_description) || "Explore published backend architecture and full-stack projects.";
      },
      ogTitle: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.og_title) || ((_b = seo.value) == null ? void 0 : _b.meta_title) || "Projects";
      },
      ogDescription: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.og_description) || ((_b = seo.value) == null ? void 0 : _b.meta_description) || "";
      },
      ogType: "website",
      ogUrl: `${siteUrl}/projects`,
      twitterCard: "summary_large_image"
    });
    useHead({
      link: [{ rel: "canonical", href: `${siteUrl}/projects` }]
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_UiSectionHeader = _sfc_main$2;
      const _component_UiSkeletonBlock = _sfc_main$1;
      const _component_ProjectsProjectCard = _sfc_main$3;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "pt-32 pb-24 sm:pt-36" }, _attrs))}><div class="section-shell">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-cyanlux-300"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(ArrowLeft), { size: 14 }, null, _parent2, _scopeId));
            _push2(`<span${_scopeId}>Back to Portfolio</span>`);
          } else {
            return [
              createVNode(unref(ArrowLeft), { size: 14 }),
              createVNode("span", null, "Back to Portfolio")
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_UiSectionHeader, {
        index: "ARCHIVE",
        eyebrow: "Published Case Studies",
        title: "All Engineering Projects",
        subtitle: "Filter by domain or search across published backend systems, APIs, and web platforms."
      }, null, _parent));
      _push(`<div class="glass-surface mb-10 rounded-3xl p-5 sm:p-6"><div class="flex flex-col gap-4 md:flex-row md:items-center md:justify-between"><div class="relative flex-1 max-w-md">`);
      _push(ssrRenderComponent(unref(Search), {
        size: 16,
        class: "pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-slate-400"
      }, null, _parent));
      _push(`<input${ssrRenderAttr("value", unref(searchInput))} type="search" placeholder="Search projects by title or description..." aria-label="Search projects" class="w-full rounded-xl border border-white/10 bg-obsidian-950/75 py-3 pr-4 pl-11 text-sm text-white placeholder-slate-500 focus:border-cyanlux-400/60 focus:outline-none focus:ring-2 focus:ring-cyanlux-400/40"></div><div class="flex items-center gap-3"><label for="project-sort" class="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400"> Sort </label><select id="project-sort" class="rounded-xl border border-white/10 bg-obsidian-950/85 px-3.5 py-2.5 text-xs text-slate-200 focus:border-cyanlux-400/60 focus:outline-none"><option value="order"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedSort)) ? ssrLooseContain(unref(selectedSort), "order") : ssrLooseEqual(unref(selectedSort), "order")) ? " selected" : ""}>Curated Order</option><option value="latest"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedSort)) ? ssrLooseContain(unref(selectedSort), "latest") : ssrLooseEqual(unref(selectedSort), "latest")) ? " selected" : ""}>Most Recent</option><option value="title"${ssrIncludeBooleanAttr(Array.isArray(unref(selectedSort)) ? ssrLooseContain(unref(selectedSort), "title") : ssrLooseEqual(unref(selectedSort), "title")) ? " selected" : ""}>Alphabetical</option></select></div></div>`);
      if (unref(categories).length > 0) {
        _push(`<div class="mt-5 flex flex-wrap gap-2 border-t border-white/[0.07] pt-5"><button type="button" class="${ssrRenderClass([
          unref(selectedCategory) === "" ? "border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white",
          "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all"
        ])}"> All Categories </button><!--[-->`);
        ssrRenderList(unref(categories), (cat) => {
          _push(`<button type="button" class="${ssrRenderClass([
            unref(selectedCategory) === cat.slug ? "border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white",
            "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all"
          ])}"><span>${ssrInterpolate(cat.name)}</span>`);
          if (cat.projects_count !== void 0) {
            _push(`<span class="font-mono text-[10px] text-slate-400">${ssrInterpolate(cat.projects_count)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (unref(pending)) {
        _push(`<div class="grid gap-7 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(3, (n) => {
          _push(ssrRenderComponent(_component_UiSkeletonBlock, {
            key: n,
            height: "h-80"
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      } else if (unref(projects).length === 0) {
        _push(`<div class="glass-surface rounded-3xl p-14 text-center"><p class="font-display text-xl font-semibold text-white"> No matching published projects </p><p class="mt-2 text-sm text-slate-400"> Try clearing your search query or switching to another project category. </p><button type="button" class="btn-secondary mt-6"> Reset Filters </button></div>`);
      } else {
        _push(`<div class="grid gap-7 md:grid-cols-2"><!--[-->`);
        ssrRenderList(unref(projects), (project) => {
          _push(ssrRenderComponent(_component_ProjectsProjectCard, {
            key: project.id,
            project
          }, null, _parent));
        });
        _push(`<!--]--></div>`);
      }
      if (unref(meta) && unref(meta).last_page > 1) {
        _push(`<nav aria-label="Projects pagination" class="mt-12 flex items-center justify-center gap-3"><button type="button"${ssrIncludeBooleanAttr(unref(currentPage) <= 1) ? " disabled" : ""} class="btn-secondary !px-4 !py-2.5 !text-xs disabled:opacity-40">`);
        _push(ssrRenderComponent(unref(ChevronLeft), { size: 15 }, null, _parent));
        _push(`<span>Previous</span></button><span class="font-mono text-xs text-slate-400"> Page ${ssrInterpolate(unref(meta).current_page)} of ${ssrInterpolate(unref(meta).last_page)}</span><button type="button"${ssrIncludeBooleanAttr(unref(currentPage) >= unref(meta).last_page) ? " disabled" : ""} class="btn-secondary !px-4 !py-2.5 !text-xs disabled:opacity-40"><span>Next</span>`);
        _push(ssrRenderComponent(unref(ChevronRight), { size: 15 }, null, _parent));
        _push(`</button></nav>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/projects/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=projects-C8MCf09W.mjs.map
