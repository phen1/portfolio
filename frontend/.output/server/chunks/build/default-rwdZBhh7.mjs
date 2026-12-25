import { b as useRoute, _ as __nuxt_component_0$1 } from './server.mjs';
import { defineComponent, withAsyncContext, computed, mergeProps, unref, ref, watch, withCtx, openBlock, createBlock, createVNode, toDisplayString, createCommentVNode, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderSlot, ssrRenderClass, ssrRenderAttr, ssrInterpolate, ssrRenderList } from 'vue/server-renderer';
import { Download, X, Menu, ArrowUp } from 'lucide-vue-next';
import { a as useProfile, b as useSiteSettings, c as useSocialLinks, u as useUiStore, _ as _sfc_main$3 } from './useSocialLinks-BWY8S8uk.mjs';
import { a as useHead } from './useApi-D_lzBC4_.mjs';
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

const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SiteNavbar",
  __ssrInlineRender: true,
  props: {
    profile: {},
    settings: {}
  },
  setup(__props) {
    const props = __props;
    const route = useRoute();
    const uiStore = useUiStore();
    const isScrolled = ref(false);
    const navItems = computed(() => {
      var _a, _b;
      const items = [
        { id: "home", label: "Home", to: "/#home" },
        { id: "about", label: "About", to: "/#about" },
        { id: "skills", label: "Skills", to: "/#skills" },
        { id: "experience", label: "Experience", to: "/#experience" },
        { id: "projects", label: "Projects", to: route.path.startsWith("/projects") ? "/projects" : "/#projects" },
        { id: "services", label: "Services", to: "/#services" }
      ];
      if (((_a = props.settings) == null ? void 0 : _a.show_education) !== false || ((_b = props.settings) == null ? void 0 : _b.show_certifications) !== false) {
        items.push({ id: "education", label: "Education", to: "/#education" });
      }
      items.push({ id: "contact", label: "Contact", to: "/#contact" });
      return items;
    });
    const brandLabel = computed(() => {
      var _a, _b, _c;
      return ((_a = props.profile) == null ? void 0 : _a.brand_name) || ((_b = props.settings) == null ? void 0 : _b.site_name) || ((_c = props.profile) == null ? void 0 : _c.full_name) || "Portfolio";
    });
    watch(() => route.fullPath, () => {
      uiStore.closeMobileMenu();
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b;
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({
        class: ["fixed inset-x-0 top-0 z-50 transition-all duration-300", unref(isScrolled) ? "py-3" : "py-5"]
      }, _attrs))}><div class="section-shell"><nav aria-label="Primary Navigation" class="${ssrRenderClass([
        unref(isScrolled) ? "glass-surface border-white/10 shadow-glass" : "border border-white/[0.04] bg-obsidian-900/45 backdrop-blur-md",
        "flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-300 sm:px-6"
      ])}">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/",
        class: "group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanlux-400 rounded-lg"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2, _c, _d;
          if (_push2) {
            if ((_a2 = __props.settings) == null ? void 0 : _a2.logo_url) {
              _push2(`<img${ssrRenderAttr("src", __props.settings.logo_url)}${ssrRenderAttr("alt", unref(brandLabel))} class="h-8 w-auto object-contain"${_scopeId}>`);
            } else {
              _push2(`<span class="flex h-9 w-9 items-center justify-center rounded-xl border border-cyanlux-400/35 bg-gradient-to-br from-cyanlux-400/20 to-obsidian-800 font-mono text-xs font-bold tracking-wider text-cyanlux-300 transition-transform duration-300 group-hover:scale-105"${_scopeId}> &lt;/&gt; </span>`);
            }
            _push2(`<div class="flex flex-col"${_scopeId}><span class="font-display text-sm font-bold tracking-wider text-white sm:text-base"${_scopeId}>${ssrInterpolate(unref(brandLabel))}</span>`);
            if ((_b2 = __props.profile) == null ? void 0 : _b2.headline) {
              _push2(`<span class="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:block"${_scopeId}>${ssrInterpolate(__props.profile.headline)}</span>`);
            } else {
              _push2(`<!---->`);
            }
            _push2(`</div>`);
          } else {
            return [
              ((_c = __props.settings) == null ? void 0 : _c.logo_url) ? (openBlock(), createBlock("img", {
                key: 0,
                src: __props.settings.logo_url,
                alt: unref(brandLabel),
                class: "h-8 w-auto object-contain"
              }, null, 8, ["src", "alt"])) : (openBlock(), createBlock("span", {
                key: 1,
                class: "flex h-9 w-9 items-center justify-center rounded-xl border border-cyanlux-400/35 bg-gradient-to-br from-cyanlux-400/20 to-obsidian-800 font-mono text-xs font-bold tracking-wider text-cyanlux-300 transition-transform duration-300 group-hover:scale-105"
              }, " </> ")),
              createVNode("div", { class: "flex flex-col" }, [
                createVNode("span", { class: "font-display text-sm font-bold tracking-wider text-white sm:text-base" }, toDisplayString(unref(brandLabel)), 1),
                ((_d = __props.profile) == null ? void 0 : _d.headline) ? (openBlock(), createBlock("span", {
                  key: 0,
                  class: "hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:block"
                }, toDisplayString(__props.profile.headline), 1)) : createCommentVNode("", true)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<ul class="hidden items-center gap-1 lg:flex"><!--[-->`);
      ssrRenderList(unref(navItems), (item) => {
        _push(`<li>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: item.to,
          class: [
            "rounded-full px-3.5 py-2 text-xs font-medium tracking-wide transition-all duration-200",
            unref(route).path.startsWith("/projects") && item.id === "projects" || unref(route).path === "/" && unref(uiStore).activeSection === item.id ? "bg-cyanlux-400/15 text-cyanlux-300" : "text-slate-300 hover:bg-white/[0.05] hover:text-white"
          ]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul><div class="hidden items-center gap-2.5 lg:flex">`);
      if ((_a = __props.profile) == null ? void 0 : _a.cv_url) {
        _push(`<a${ssrRenderAttr("href", __props.profile.cv_url)}${ssrRenderAttr("download", __props.profile.cv_filename || void 0)} target="_blank" rel="noopener noreferrer" class="btn-secondary !px-4 !py-2 !text-xs">`);
        _push(ssrRenderComponent(unref(Download), { size: 14 }, null, _parent));
        _push(`<span>Download CV</span></a>`);
      } else {
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: "/#contact",
          class: "btn-secondary !px-4 !py-2 !text-xs"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<span${_scopeId}>Request CV</span>`);
            } else {
              return [
                createVNode("span", null, "Request CV")
              ];
            }
          }),
          _: 1
        }, _parent));
      }
      _push(`</div><button type="button" class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-cyanlux-400/40 hover:text-white lg:hidden"${ssrRenderAttr("aria-expanded", unref(uiStore).mobileMenuOpen)} aria-label="Toggle navigation menu">`);
      if (unref(uiStore).mobileMenuOpen) {
        _push(ssrRenderComponent(unref(X), { size: 20 }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Menu), { size: 20 }, null, _parent));
      }
      _push(`</button></nav></div>`);
      if (unref(uiStore).mobileMenuOpen) {
        _push(`<div class="section-shell mt-2 lg:hidden"><div class="glass-surface rounded-2xl p-4 shadow-glass"><ul class="space-y-1"><!--[-->`);
        ssrRenderList(unref(navItems), (item) => {
          _push(`<li>`);
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: item.to,
            class: "block rounded-xl px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/[0.06] hover:text-cyanlux-300",
            onClick: ($event) => unref(uiStore).closeMobileMenu()
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`${ssrInterpolate(item.label)}`);
              } else {
                return [
                  createTextVNode(toDisplayString(item.label), 1)
                ];
              }
            }),
            _: 2
          }, _parent));
          _push(`</li>`);
        });
        _push(`<!--]--></ul><div class="mt-4 border-t border-white/10 pt-4">`);
        if ((_b = __props.profile) == null ? void 0 : _b.cv_url) {
          _push(`<a${ssrRenderAttr("href", __props.profile.cv_url)}${ssrRenderAttr("download", __props.profile.cv_filename || void 0)} target="_blank" rel="noopener noreferrer" class="btn-primary w-full !py-3 !text-xs">`);
          _push(ssrRenderComponent(unref(Download), { size: 15 }, null, _parent));
          _push(`<span>Download CV</span></a>`);
        } else {
          _push(ssrRenderComponent(_component_NuxtLink, {
            to: "/#contact",
            class: "btn-primary w-full !py-3 !text-xs",
            onClick: ($event) => unref(uiStore).closeMobileMenu()
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<span${_scopeId}>Get in Touch</span>`);
              } else {
                return [
                  createVNode("span", null, "Get in Touch")
                ];
              }
            }),
            _: 1
          }, _parent));
        }
        _push(`</div></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</header>`);
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/SiteNavbar.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "SiteFooter",
  __ssrInlineRender: true,
  props: {
    profile: {},
    settings: {},
    socialLinks: {}
  },
  setup(__props) {
    const props = __props;
    const currentYear = (/* @__PURE__ */ new Date()).getFullYear();
    const footerBrand = computed(() => {
      var _a, _b, _c;
      return ((_a = props.profile) == null ? void 0 : _a.brand_name) || ((_b = props.settings) == null ? void 0 : _b.site_name) || ((_c = props.profile) == null ? void 0 : _c.full_name) || "Portfolio";
    });
    const copyrightHolder = computed(() => {
      var _a, _b;
      return ((_a = props.settings) == null ? void 0 : _a.copyright_name) || ((_b = props.profile) == null ? void 0 : _b.full_name) || footerBrand.value;
    });
    const footerNav = [
      { label: "Home", to: "/#home" },
      { label: "About", to: "/#about" },
      { label: "Skills", to: "/#skills" },
      { label: "Experience", to: "/#experience" },
      { label: "Projects", to: "/projects" },
      { label: "Services", to: "/#services" },
      { label: "Contact", to: "/#contact" }
    ];
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e;
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_UiIconRenderer = _sfc_main$3;
      _push(`<footer${ssrRenderAttrs(mergeProps({ class: "relative border-t border-white/[0.08] bg-obsidian-950/90" }, _attrs))}><div class="section-shell py-14 sm:py-16"><div class="grid gap-10 md:grid-cols-12 md:items-start"><div class="md:col-span-5"><div class="flex items-center gap-3"><span class="flex h-9 w-9 items-center justify-center rounded-xl border border-cyanlux-400/35 bg-cyanlux-400/10 font-mono text-xs font-bold text-cyanlux-300"> &lt;/&gt; </span><div><p class="font-display text-base font-bold tracking-wider text-white">${ssrInterpolate(unref(footerBrand))}</p>`);
      if ((_a = __props.profile) == null ? void 0 : _a.headline) {
        _push(`<p class="font-mono text-[11px] uppercase tracking-[0.18em] text-slate-400">${ssrInterpolate(__props.profile.headline)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div>`);
      if (((_b = __props.settings) == null ? void 0 : _b.footer_description) || ((_c = __props.profile) == null ? void 0 : _c.short_bio)) {
        _push(`<p class="mt-4 max-w-md text-sm leading-relaxed text-slate-400">${ssrInterpolate(((_d = __props.settings) == null ? void 0 : _d.footer_description) || ((_e = __props.profile) == null ? void 0 : _e.short_bio))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="md:col-span-4"><p class="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400"> Navigation </p><ul class="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5"><!--[-->`);
      ssrRenderList(footerNav, (link) => {
        _push(`<li>`);
        _push(ssrRenderComponent(_component_NuxtLink, {
          to: link.to,
          class: "text-sm text-slate-300 transition-colors hover:text-cyanlux-300"
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(link.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(link.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
        _push(`</li>`);
      });
      _push(`<!--]--></ul></div><div class="flex flex-col items-start justify-between gap-6 md:col-span-3 md:items-end">`);
      if (__props.socialLinks.length > 0) {
        _push(`<div class="w-full md:text-right"><p class="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400"> Connect </p><div class="mt-4 flex flex-wrap gap-2.5 md:justify-end"><!--[-->`);
        ssrRenderList(__props.socialLinks, (link) => {
          _push(`<a${ssrRenderAttr("href", link.url)}${ssrRenderAttr("target", link.url.startsWith("mailto:") ? void 0 : "_blank")}${ssrRenderAttr("rel", link.url.startsWith("mailto:") ? void 0 : "noopener noreferrer")}${ssrRenderAttr("aria-label", link.label)} class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyanlux-400/45 hover:bg-cyanlux-400/10 hover:text-cyanlux-300">`);
          _push(ssrRenderComponent(_component_UiIconRenderer, {
            name: link.icon || link.platform,
            size: 17
          }, null, _parent));
          _push(`</a>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<button type="button" class="btn-secondary !px-4 !py-2.5 !text-xs" aria-label="Back to top">`);
      _push(ssrRenderComponent(unref(ArrowUp), { size: 14 }, null, _parent));
      _push(`<span>Back to Top</span></button></div></div><div class="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row"><p>\xA9 ${ssrInterpolate(unref(currentYear))} ${ssrInterpolate(unref(copyrightHolder))}. All rights reserved.</p><p class="font-mono text-[11px] text-slate-500"> Nuxt 3 SSR \xB7 Vue 3 \xB7 Three.js \xB7 Laravel API \xB7 Filament CMS </p></div></div></footer>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/layout/SiteFooter.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "default",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const { data: profileRes } = ([__temp, __restore] = withAsyncContext(() => useProfile()), __temp = await __temp, __restore(), __temp);
    const { data: settingsRes } = ([__temp, __restore] = withAsyncContext(() => useSiteSettings()), __temp = await __temp, __restore(), __temp);
    const { data: socialRes } = ([__temp, __restore] = withAsyncContext(() => useSocialLinks()), __temp = await __temp, __restore(), __temp);
    const profile = computed(() => {
      var _a, _b;
      return (_b = (_a = profileRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const settings = computed(() => {
      var _a, _b;
      return (_b = (_a = settingsRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const socialLinks = computed(() => {
      var _a, _b;
      return (_b = (_a = socialRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    useHead(() => {
      var _a;
      return {
        link: ((_a = settings.value) == null ? void 0 : _a.favicon_url) ? [{ rel: "icon", href: settings.value.favicon_url }] : []
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_LayoutSiteNavbar = _sfc_main$2;
      const _component_LayoutSiteFooter = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative min-h-screen bg-obsidian-900 text-slate-100" }, _attrs))}><div class="pointer-events-none fixed inset-0 -z-10 bg-grid-subtle bg-grid-48 opacity-40" aria-hidden="true"></div><div class="pointer-events-none fixed inset-0 -z-10 bg-radial-spotlight" aria-hidden="true"></div>`);
      _push(ssrRenderComponent(_component_LayoutSiteNavbar, {
        profile: unref(profile),
        settings: unref(settings)
      }, null, _parent));
      _push(`<main id="main-content" class="relative z-10">`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</main>`);
      _push(ssrRenderComponent(_component_LayoutSiteFooter, {
        profile: unref(profile),
        settings: unref(settings),
        "social-links": unref(socialLinks)
      }, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("layouts/default.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=default-rwdZBhh7.mjs.map
