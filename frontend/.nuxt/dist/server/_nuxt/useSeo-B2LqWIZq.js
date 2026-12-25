import { ref, defineComponent, mergeProps, useSSRContext, computed, unref, withCtx, openBlock, createBlock, createVNode, Fragment, renderList, toDisplayString, createCommentVNode } from "vue";
import { ssrRenderAttrs, ssrRenderClass, ssrInterpolate, ssrRenderStyle, ssrRenderSlot, ssrRenderComponent, ssrRenderAttr, ssrRenderList } from "vue/server-renderer";
import { _ as __nuxt_component_0 } from "../server.mjs";
import { Layers, ArrowUpRight, Github, ExternalLink } from "lucide-vue-next";
import { u as useApiBase, a as useFetch } from "./useApi-D_lzBC4_.js";
function useMotionPreference() {
  const prefersReducedMotion = ref(false);
  const webglSupported = ref(true);
  return {
    prefersReducedMotion,
    webglSupported
  };
}
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SectionHeader",
  __ssrInlineRender: true,
  props: {
    index: {},
    eyebrow: {},
    title: {},
    subtitle: {},
    align: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        class: ["mb-14 sm:mb-16", __props.align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"]
      }, _attrs))}><div class="${ssrRenderClass([__props.align === "center" ? "justify-center" : "", "mb-4 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-cyanlux-300/90"])}"><span class="rounded border border-cyanlux-400/30 bg-cyanlux-400/10 px-2 py-0.5 text-[11px] font-semibold text-cyanlux-300">${ssrInterpolate(__props.index)}</span><span class="h-px w-8 bg-gradient-to-r from-cyanlux-400/60 to-transparent"></span><span>${ssrInterpolate(__props.eyebrow)}</span></div><h2 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.85rem] lg:leading-[1.12]">${ssrInterpolate(__props.title)}</h2>`);
      if (__props.subtitle) {
        _push(`<p class="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">${ssrInterpolate(__props.subtitle)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/SectionHeader.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TiltCard",
  __ssrInlineRender: true,
  props: {
    maxTilt: { default: 6 },
    spotlight: { type: Boolean, default: true }
  },
  setup(__props) {
    const cardRef = ref(null);
    const rotateX = ref(0);
    const rotateY = ref(0);
    const mouseX = ref(50);
    const mouseY = ref(50);
    const isHovered = ref(false);
    const { prefersReducedMotion } = useMotionPreference();
    const cardStyle = computed(() => {
      if (prefersReducedMotion.value || !isHovered.value && rotateX.value === 0 && rotateY.value === 0) {
        return {};
      }
      return {
        transform: `perspective(1000px) rotateX(${rotateX.value.toFixed(2)}deg) rotateY(${rotateY.value.toFixed(2)}deg) translateZ(0)`
      };
    });
    const spotlightStyle = computed(() => ({
      background: `radial-gradient(420px circle at ${mouseX.value}% ${mouseY.value}%, rgba(56, 189, 248, 0.14), transparent 60%)`
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "cardRef",
        ref: cardRef,
        class: "tilt-card relative overflow-hidden",
        style: unref(cardStyle)
      }, _attrs))}>`);
      if (__props.spotlight) {
        _push(`<div class="${ssrRenderClass([unref(isHovered) ? "opacity-100" : "opacity-0", "pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"])}" style="${ssrRenderStyle(unref(spotlightStyle))}" aria-hidden="true"></div>`);
      } else {
        _push(`<!---->`);
      }
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</div>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/TiltCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "ProjectCard",
  __ssrInlineRender: true,
  props: {
    project: {},
    featuredLayout: { type: Boolean }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiTiltCard = _sfc_main$1;
      const _component_NuxtLink = __nuxt_component_0;
      _push(ssrRenderComponent(_component_UiTiltCard, mergeProps({
        "max-tilt": 5,
        class: "glass-surface-hover group flex h-full flex-col rounded-3xl"
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `/projects/${__props.project.slug}`,
              class: "relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-obsidian-950"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  if (__props.project.thumbnail_url) {
                    _push3(`<img${ssrRenderAttr("src", __props.project.thumbnail_url)}${ssrRenderAttr("alt", __props.project.title)} loading="lazy" class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"${_scopeId2}>`);
                  } else {
                    _push3(`<div class="flex h-full w-full items-center justify-center bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-obsidian-950"${_scopeId2}>`);
                    _push3(ssrRenderComponent(unref(Layers), {
                      size: 44,
                      class: "text-cyanlux-400/40"
                    }, null, _parent3, _scopeId2));
                    _push3(`</div>`);
                  }
                  _push3(`<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65"${_scopeId2}></div><div class="absolute top-4 left-4 z-20 flex flex-wrap gap-2"${_scopeId2}><!--[-->`);
                  ssrRenderList(__props.project.categories, (cat) => {
                    _push3(`<span class="rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cyanlux-300 backdrop-blur-md"${_scopeId2}>${ssrInterpolate(cat.name)}</span>`);
                  });
                  _push3(`<!--]--></div>`);
                  if (__props.project.is_featured) {
                    _push3(`<span class="absolute top-4 right-4 z-20 rounded-full border border-champagne-400/35 bg-obsidian-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-champagne-300 backdrop-blur-md"${_scopeId2}> Featured </span>`);
                  } else {
                    _push3(`<!---->`);
                  }
                } else {
                  return [
                    __props.project.thumbnail_url ? (openBlock(), createBlock("img", {
                      key: 0,
                      src: __props.project.thumbnail_url,
                      alt: __props.project.title,
                      loading: "lazy",
                      class: "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                      key: 1,
                      class: "flex h-full w-full items-center justify-center bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-obsidian-950"
                    }, [
                      createVNode(unref(Layers), {
                        size: 44,
                        class: "text-cyanlux-400/40"
                      })
                    ])),
                    createVNode("div", { class: "pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" }),
                    createVNode("div", { class: "absolute top-4 left-4 z-20 flex flex-wrap gap-2" }, [
                      (openBlock(true), createBlock(Fragment, null, renderList(__props.project.categories, (cat) => {
                        return openBlock(), createBlock("span", {
                          key: cat.id,
                          class: "rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cyanlux-300 backdrop-blur-md"
                        }, toDisplayString(cat.name), 1);
                      }), 128))
                    ]),
                    __props.project.is_featured ? (openBlock(), createBlock("span", {
                      key: 2,
                      class: "absolute top-4 right-4 z-20 rounded-full border border-champagne-400/35 bg-obsidian-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-champagne-300 backdrop-blur-md"
                    }, " Featured ")) : createCommentVNode("", true)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="relative z-20 flex flex-1 flex-col p-6 sm:p-7"${_scopeId}><div class="flex items-start justify-between gap-4"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `/projects/${__props.project.slug}`,
              class: "group/title"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<h3 class="font-display text-xl font-bold tracking-tight text-white transition-colors group-hover/title:text-cyanlux-300 sm:text-2xl"${_scopeId2}>${ssrInterpolate(__props.project.title)}</h3>`);
                } else {
                  return [
                    createVNode("h3", { class: "font-display text-xl font-bold tracking-tight text-white transition-colors group-hover/title:text-cyanlux-300 sm:text-2xl" }, toDisplayString(__props.project.title), 1)
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`</div><p class="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400"${_scopeId}>${ssrInterpolate(__props.project.short_description)}</p>`);
            if (__props.project.technologies && __props.project.technologies.length > 0) {
              _push2(`<div class="mt-5 flex flex-wrap gap-1.5"${_scopeId}><!--[-->`);
              ssrRenderList(__props.project.technologies.slice(0, 6), (tech) => {
                _push2(`<span class="rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"${_scopeId}>${ssrInterpolate(tech)}</span>`);
              });
              _push2(`<!--]-->`);
              if (__props.project.technologies.length > 6) {
                _push2(`<span class="rounded-md border border-white/[0.06] px-2 py-1 font-mono text-[11px] text-slate-500"${_scopeId}> +${ssrInterpolate(__props.project.technologies.length - 6)}</span>`);
              } else {
                _push2(`<!---->`);
              }
              _push2(`</div>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`<div class="mt-auto flex items-center justify-between gap-4 pt-6"${_scopeId}>`);
            _push2(ssrRenderComponent(_component_NuxtLink, {
              to: `/projects/${__props.project.slug}`,
              class: "inline-flex items-center gap-1.5 text-sm font-semibold text-cyanlux-300 transition-colors hover:text-cyanlux-200"
            }, {
              default: withCtx((_2, _push3, _parent3, _scopeId2) => {
                if (_push3) {
                  _push3(`<span${_scopeId2}>Explore Case Study</span>`);
                  _push3(ssrRenderComponent(unref(ArrowUpRight), {
                    size: 16,
                    class: "transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  }, null, _parent3, _scopeId2));
                } else {
                  return [
                    createVNode("span", null, "Explore Case Study"),
                    createVNode(unref(ArrowUpRight), {
                      size: 16,
                      class: "transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    })
                  ];
                }
              }),
              _: 1
            }, _parent2, _scopeId));
            _push2(`<div class="flex items-center gap-2"${_scopeId}>`);
            if (__props.project.github_url) {
              _push2(`<a${ssrRenderAttr("href", __props.project.github_url)} target="_blank" rel="noopener noreferrer" aria-label="View source on GitHub" class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(Github), { size: 15 }, null, _parent2, _scopeId));
              _push2(`</a>`);
            } else {
              _push2(`<!---->`);
            }
            if (__props.project.live_url) {
              _push2(`<a${ssrRenderAttr("href", __props.project.live_url)} target="_blank" rel="noopener noreferrer" aria-label="Open live project" class="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"${_scopeId}>`);
              _push2(ssrRenderComponent(unref(ExternalLink), { size: 15 }, null, _parent2, _scopeId));
              _push2(`</a>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div></div></div>`);
          } else {
            return [
              createVNode(_component_NuxtLink, {
                to: `/projects/${__props.project.slug}`,
                class: "relative block aspect-[16/10] w-full overflow-hidden border-b border-white/[0.08] bg-obsidian-950"
              }, {
                default: withCtx(() => [
                  __props.project.thumbnail_url ? (openBlock(), createBlock("img", {
                    key: 0,
                    src: __props.project.thumbnail_url,
                    alt: __props.project.title,
                    loading: "lazy",
                    class: "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("div", {
                    key: 1,
                    class: "flex h-full w-full items-center justify-center bg-gradient-to-br from-obsidian-800 via-obsidian-900 to-obsidian-950"
                  }, [
                    createVNode(unref(Layers), {
                      size: 44,
                      class: "text-cyanlux-400/40"
                    })
                  ])),
                  createVNode("div", { class: "pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-obsidian-950/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-65" }),
                  createVNode("div", { class: "absolute top-4 left-4 z-20 flex flex-wrap gap-2" }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(__props.project.categories, (cat) => {
                      return openBlock(), createBlock("span", {
                        key: cat.id,
                        class: "rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-cyanlux-300 backdrop-blur-md"
                      }, toDisplayString(cat.name), 1);
                    }), 128))
                  ]),
                  __props.project.is_featured ? (openBlock(), createBlock("span", {
                    key: 2,
                    class: "absolute top-4 right-4 z-20 rounded-full border border-champagne-400/35 bg-obsidian-950/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-champagne-300 backdrop-blur-md"
                  }, " Featured ")) : createCommentVNode("", true)
                ]),
                _: 1
              }, 8, ["to"]),
              createVNode("div", { class: "relative z-20 flex flex-1 flex-col p-6 sm:p-7" }, [
                createVNode("div", { class: "flex items-start justify-between gap-4" }, [
                  createVNode(_component_NuxtLink, {
                    to: `/projects/${__props.project.slug}`,
                    class: "group/title"
                  }, {
                    default: withCtx(() => [
                      createVNode("h3", { class: "font-display text-xl font-bold tracking-tight text-white transition-colors group-hover/title:text-cyanlux-300 sm:text-2xl" }, toDisplayString(__props.project.title), 1)
                    ]),
                    _: 1
                  }, 8, ["to"])
                ]),
                createVNode("p", { class: "mt-3 line-clamp-3 text-sm leading-relaxed text-slate-400" }, toDisplayString(__props.project.short_description), 1),
                __props.project.technologies && __props.project.technologies.length > 0 ? (openBlock(), createBlock("div", {
                  key: 0,
                  class: "mt-5 flex flex-wrap gap-1.5"
                }, [
                  (openBlock(true), createBlock(Fragment, null, renderList(__props.project.technologies.slice(0, 6), (tech) => {
                    return openBlock(), createBlock("span", {
                      key: tech,
                      class: "rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    }, toDisplayString(tech), 1);
                  }), 128)),
                  __props.project.technologies.length > 6 ? (openBlock(), createBlock("span", {
                    key: 0,
                    class: "rounded-md border border-white/[0.06] px-2 py-1 font-mono text-[11px] text-slate-500"
                  }, " +" + toDisplayString(__props.project.technologies.length - 6), 1)) : createCommentVNode("", true)
                ])) : createCommentVNode("", true),
                createVNode("div", { class: "mt-auto flex items-center justify-between gap-4 pt-6" }, [
                  createVNode(_component_NuxtLink, {
                    to: `/projects/${__props.project.slug}`,
                    class: "inline-flex items-center gap-1.5 text-sm font-semibold text-cyanlux-300 transition-colors hover:text-cyanlux-200"
                  }, {
                    default: withCtx(() => [
                      createVNode("span", null, "Explore Case Study"),
                      createVNode(unref(ArrowUpRight), {
                        size: 16,
                        class: "transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      })
                    ]),
                    _: 1
                  }, 8, ["to"]),
                  createVNode("div", { class: "flex items-center gap-2" }, [
                    __props.project.github_url ? (openBlock(), createBlock("a", {
                      key: 0,
                      href: __props.project.github_url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "View source on GitHub",
                      class: "inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
                    }, [
                      createVNode(unref(Github), { size: 15 })
                    ], 8, ["href"])) : createCommentVNode("", true),
                    __props.project.live_url ? (openBlock(), createBlock("a", {
                      key: 1,
                      href: __props.project.live_url,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      "aria-label": "Open live project",
                      class: "inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300"
                    }, [
                      createVNode(unref(ExternalLink), { size: 15 })
                    ], 8, ["href"])) : createCommentVNode("", true)
                  ])
                ])
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/projects/ProjectCard.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
function useSeo(pageKey) {
  const baseURL = useApiBase();
  return useFetch(
    `/seo/${encodeURIComponent(pageKey)}`,
    {
      key: `portfolio:seo:${pageKey}`,
      baseURL,
      default: () => ({ data: null })
    },
    "$xZW0KeaPMG"
    /* nuxt-injected */
  );
}
export {
  _sfc_main$2 as _,
  _sfc_main$1 as a,
  _sfc_main as b,
  useSeo as c,
  useMotionPreference as u
};
//# sourceMappingURL=useSeo-B2LqWIZq.js.map
