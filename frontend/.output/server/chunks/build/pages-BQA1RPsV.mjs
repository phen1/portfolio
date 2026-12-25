import { u as useRuntimeConfig, _ as __nuxt_component_0$1, a as __nuxt_component_0$2 } from './server.mjs';
import { u as useUiStore, a as useProfile, b as useSiteSettings, c as useSocialLinks, _ as _sfc_main$b } from './useSocialLinks-BWY8S8uk.mjs';
import { defineComponent, ref, withAsyncContext, computed, mergeProps, unref, withCtx, createVNode, toDisplayString, openBlock, createBlock, createCommentVNode, Fragment, renderList, reactive, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrInterpolate, ssrRenderAttr, ssrRenderList, ssrRenderClass, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { Sparkles, ArrowUpRight, ArrowDownRight, Download, MapPin, Compass, Layers, ShieldCheck, Briefcase, Calendar, CheckCircle2, ArrowRight, Check, GraduationCap, Award, ExternalLink, Quote, Mail, Phone, AlertCircle, Loader2, Send } from 'lucide-vue-next';
import { u as useMotionPreference, a as useSeo, _ as _sfc_main$2$1, b as _sfc_main$1$1, c as _sfc_main$c } from './useSeo-B2LqWIZq.mjs';
import { s as sanitizeRichHtml } from './sanitize-3BYVDiTM.mjs';
import { u as useSeoMeta, a as useHead, b as useApiBase, c as useFetch } from './useApi-D_lzBC4_.mjs';
import { u as useProjects, a as useProjectCategories } from './useProjects-Us2rM8tN.mjs';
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

const _sfc_main$a = /* @__PURE__ */ defineComponent({
  __name: "HeroStaticFallback",
  __ssrInlineRender: true,
  props: {
    accentColor: { default: "#38BDF8" },
    headline: { default: "PHP Backend Developer" }
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-obsidian-850 via-obsidian-900 to-obsidian-950 p-8" }, _attrs))}><svg viewBox="0 0 440 440" fill="none" class="h-full w-full max-w-[380px]"><defs><radialGradient id="staticCoreGlow" cx="50%" cy="50%" r="50%"><stop offset="0%"${ssrRenderAttr("stop-color", __props.accentColor)} stop-opacity="0.32"></stop><stop offset="70%"${ssrRenderAttr("stop-color", __props.accentColor)} stop-opacity="0.06"></stop><stop offset="100%" stop-color="#07080D" stop-opacity="0"></stop></radialGradient></defs><circle cx="220" cy="220" r="190" fill="url(#staticCoreGlow)"></circle><g class="animate-slow-spin origin-center" style="transform-origin:220px 220px;"><circle cx="220" cy="220" r="168"${ssrRenderAttr("stroke", __props.accentColor)} stroke-opacity="0.4" stroke-width="1.2" stroke-dasharray="7 9"></circle><circle cx="388" cy="220" r="5"${ssrRenderAttr("fill", __props.accentColor)}></circle></g><circle cx="220" cy="220" r="126" stroke="#E5B567" stroke-opacity="0.35" stroke-width="1"></circle><polygon points="220,104 320,162 320,278 220,336 120,278 120,162" fill="#0F172A" fill-opacity="0.72"${ssrRenderAttr("stroke", __props.accentColor)} stroke-width="1.5"></polygon><polygon points="220,142 288,181 288,259 220,298 152,259 152,181" fill="none"${ssrRenderAttr("stroke", __props.accentColor)} stroke-opacity="0.5" stroke-width="1.2"></polygon><text x="220" y="214" text-anchor="middle" fill="#F8FAFC" font-family="JetBrains Mono, ui-monospace, monospace" font-size="28" font-weight="700" letter-spacing="5"> &lt;/&gt; </text><text x="220" y="246" text-anchor="middle"${ssrRenderAttr("fill", __props.accentColor)} font-family="JetBrains Mono, ui-monospace, monospace" font-size="10" letter-spacing="3"> SYSTEMS ARCHITECTURE </text></svg></div>`);
    };
  }
});
const _sfc_setup$a = _sfc_main$a.setup;
_sfc_main$a.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/three/HeroStaticFallback.vue");
  return _sfc_setup$a ? _sfc_setup$a(props, ctx) : void 0;
};
const _sfc_main$9 = /* @__PURE__ */ defineComponent({
  __name: "HeroSection",
  __ssrInlineRender: true,
  props: {
    hero: {},
    profile: {},
    settings: {},
    socialLinks: {}
  },
  setup(__props) {
    const props = __props;
    const heroRoot = ref(null);
    const { prefersReducedMotion, webglSupported } = useMotionPreference();
    const shouldRender3D = computed(() => {
      var _a;
      return ((_a = props.settings) == null ? void 0 : _a.enable_3d_effects) !== false && webglSupported.value && !prefersReducedMotion.value;
    });
    const accentColor = computed(() => {
      var _a;
      return ((_a = props.hero) == null ? void 0 : _a.accent_color) || "#38BDF8";
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l, _m, _n, _o, _p, _q, _r, _s, _t, _u, _v, _w, _x, _y, _z, _A, _B, _C, _D;
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_UiIconRenderer = _sfc_main$b;
      const _component_ClientOnly = __nuxt_component_0$2;
      const _component_ThreeHeroStaticFallback = _sfc_main$a;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "home",
        ref_key: "heroRoot",
        ref: heroRoot,
        class: "relative flex min-h-[96vh] items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-36 lg:pb-24"
      }, _attrs))}><div class="pointer-events-none absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full opacity-25 blur-[130px]" style="${ssrRenderStyle({ background: `radial-gradient(circle, ${unref(accentColor)}, transparent 70%)` })}" aria-hidden="true"></div><div class="pointer-events-none absolute bottom-[-12%] left-[-8%] h-[420px] w-[420px] rounded-full bg-champagne-400/15 opacity-25 blur-[120px]" aria-hidden="true"></div><div class="section-shell relative z-10"><div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-8"><div class="lg:col-span-7"><div data-hero-reveal class="flex flex-wrap items-center gap-3">`);
      if (((_a = __props.hero) == null ? void 0 : _a.eyebrow_text) || ((_b = __props.profile) == null ? void 0 : _b.headline)) {
        _push(`<span class="eyebrow-pill">`);
        _push(ssrRenderComponent(unref(Sparkles), { size: 12 }, null, _parent));
        _push(`<span>${ssrInterpolate(((_c = __props.hero) == null ? void 0 : _c.eyebrow_text) || ((_d = __props.profile) == null ? void 0 : _d.headline))}</span></span>`);
      } else {
        _push(`<!---->`);
      }
      if (((_e = __props.profile) == null ? void 0 : _e.is_available) && ((_f = __props.profile) == null ? void 0 : _f.availability_status)) {
        _push(`<span class="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-[11px] text-emerald-300"><span class="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse"></span><span>${ssrInterpolate(__props.profile.availability_status)}</span></span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><h1 data-hero-reveal class="mt-7 font-display text-4xl font-bold leading-[1.04] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[4.15rem]"><span class="block">${ssrInterpolate(((_g = __props.hero) == null ? void 0 : _g.title) || ((_h = __props.profile) == null ? void 0 : _h.full_name))}</span>`);
      if ((_i = __props.hero) == null ? void 0 : _i.highlighted_title) {
        _push(`<span class="mt-1 block text-gradient-accent">${ssrInterpolate(__props.hero.highlighted_title)}</span>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</h1>`);
      if (((_j = __props.profile) == null ? void 0 : _j.full_name) || ((_k = __props.hero) == null ? void 0 : _k.subtitle)) {
        _push(`<p data-hero-reveal class="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.18em] text-slate-300 sm:text-sm">`);
        if ((_l = __props.profile) == null ? void 0 : _l.full_name) {
          _push(`<span class="text-white font-semibold">${ssrInterpolate(__props.profile.full_name)}</span>`);
        } else {
          _push(`<!---->`);
        }
        if (((_m = __props.profile) == null ? void 0 : _m.full_name) && (((_n = __props.profile) == null ? void 0 : _n.headline) || ((_o = __props.hero) == null ? void 0 : _o.subtitle))) {
          _push(`<span class="text-cyanlux-400">/</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<span class="text-cyanlux-300">${ssrInterpolate(((_p = __props.hero) == null ? void 0 : _p.subtitle) || ((_q = __props.profile) == null ? void 0 : _q.headline))}</span></p>`);
      } else {
        _push(`<!---->`);
      }
      if (((_r = __props.hero) == null ? void 0 : _r.description) || ((_s = __props.profile) == null ? void 0 : _s.short_bio)) {
        _push(`<p data-hero-reveal class="mt-6 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">${ssrInterpolate(((_t = __props.hero) == null ? void 0 : _t.description) || ((_u = __props.profile) == null ? void 0 : _u.short_bio))}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div data-hero-reveal class="mt-9 flex flex-wrap items-center gap-3.5">`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: ((_v = __props.hero) == null ? void 0 : _v.primary_cta_url) || "#projects",
        class: "btn-primary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(((_a2 = __props.hero) == null ? void 0 : _a2.primary_cta_label) || "View Projects")}</span>`);
            _push2(ssrRenderComponent(unref(ArrowUpRight), { size: 17 }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, toDisplayString(((_b2 = __props.hero) == null ? void 0 : _b2.primary_cta_label) || "View Projects"), 1),
              createVNode(unref(ArrowUpRight), { size: 17 })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: ((_w = __props.hero) == null ? void 0 : _w.secondary_cta_url) || "#contact",
        class: "btn-secondary"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            _push2(`<span${_scopeId}>${ssrInterpolate(((_a2 = __props.hero) == null ? void 0 : _a2.secondary_cta_label) || "Contact Me")}</span>`);
            _push2(ssrRenderComponent(unref(ArrowDownRight), { size: 16 }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, toDisplayString(((_b2 = __props.hero) == null ? void 0 : _b2.secondary_cta_label) || "Contact Me"), 1),
              createVNode(unref(ArrowDownRight), { size: 16 })
            ];
          }
        }),
        _: 1
      }, _parent));
      if (((_x = __props.hero) == null ? void 0 : _x.show_cv_button) !== false && ((_y = __props.profile) == null ? void 0 : _y.cv_url)) {
        _push(`<a${ssrRenderAttr("href", __props.profile.cv_url)}${ssrRenderAttr("download", __props.profile.cv_filename || void 0)} target="_blank" rel="noopener noreferrer" class="btn-ghost border border-white/10">`);
        _push(ssrRenderComponent(unref(Download), { size: 15 }, null, _parent));
        _push(`<span>${ssrInterpolate(((_z = __props.hero) == null ? void 0 : _z.cv_button_label) || "Download CV")}</span></a>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div data-hero-reveal class="mt-10 flex flex-wrap items-center gap-6 border-t border-white/[0.08] pt-7">`);
      if ((_A = __props.profile) == null ? void 0 : _A.years_of_experience_label) {
        _push(`<div class="flex flex-col"><span class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Experience</span><span class="mt-1 font-display text-sm font-semibold text-white">${ssrInterpolate(__props.profile.years_of_experience_label)}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if ((_B = __props.profile) == null ? void 0 : _B.location) {
        _push(`<div class="flex flex-col"><span class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">Location</span><span class="mt-1 inline-flex items-center gap-1.5 text-sm text-slate-200">`);
        _push(ssrRenderComponent(unref(MapPin), {
          size: 14,
          class: "text-cyanlux-400"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(__props.profile.location)}</span></span></div>`);
      } else {
        _push(`<!---->`);
      }
      if (((_C = __props.hero) == null ? void 0 : _C.show_social_links) !== false && __props.socialLinks.length > 0) {
        _push(`<div class="flex items-center gap-2 sm:ml-auto"><!--[-->`);
        ssrRenderList(__props.socialLinks, (link) => {
          _push(`<a${ssrRenderAttr("href", link.url)}${ssrRenderAttr("target", link.url.startsWith("mailto:") ? void 0 : "_blank")}${ssrRenderAttr("rel", link.url.startsWith("mailto:") ? void 0 : "noopener noreferrer")}${ssrRenderAttr("aria-label", link.label)} class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyanlux-400/50 hover:bg-cyanlux-400/10 hover:text-cyanlux-300">`);
          _push(ssrRenderComponent(_component_UiIconRenderer, {
            name: link.icon || link.platform,
            size: 17
          }, null, _parent));
          _push(`</a>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="relative lg:col-span-5"><div class="relative mx-auto aspect-square w-full max-w-[520px] overflow-hidden rounded-[2rem] border border-white/[0.08] bg-obsidian-850/60 shadow-glass">`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {
        fallback: withCtx((_, _push2, _parent2, _scopeId) => {
          var _a2, _b2;
          if (_push2) {
            _push2(ssrRenderComponent(_component_ThreeHeroStaticFallback, {
              "accent-color": unref(accentColor),
              headline: ((_a2 = __props.profile) == null ? void 0 : _a2.headline) || "PHP Backend Developer"
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_component_ThreeHeroStaticFallback, {
                "accent-color": unref(accentColor),
                headline: ((_b2 = __props.profile) == null ? void 0 : _b2.headline) || "PHP Backend Developer"
              }, null, 8, ["accent-color", "headline"])
            ];
          }
        })
      }, _parent));
      _push(`<div class="pointer-events-none absolute inset-x-5 bottom-5 flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian-950/70 px-4 py-2.5 backdrop-blur-md"><div class="flex items-center gap-2 font-mono text-[11px] text-slate-300"><span class="h-2 w-2 rounded-full bg-cyanlux-400"></span><span>${ssrInterpolate(((_D = __props.profile) == null ? void 0 : _D.headline) || "Systems Architecture")}</span></div><span class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">${ssrInterpolate(unref(shouldRender3D) ? "Interactive 3D" : "Architectural View")}</span></div></div></div></div></div></section>`);
    };
  }
});
const _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/HeroSection.vue");
  return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
const _sfc_main$8 = /* @__PURE__ */ defineComponent({
  __name: "AboutSection",
  __ssrInlineRender: true,
  props: {
    about: {},
    profile: {}
  },
  setup(__props) {
    const props = __props;
    const safeBiography = computed(() => {
      var _a;
      return sanitizeRichHtml((_a = props.about) == null ? void 0 : _a.biography);
    });
    const portraitSrc = computed(() => {
      var _a, _b;
      return ((_a = props.about) == null ? void 0 : _a.profile_image_url) || ((_b = props.profile) == null ? void 0 : _b.avatar_url) || null;
    });
    return (_ctx, _push, _parent, _attrs) => {
      var _a, _b, _c, _d, _e, _f;
      const _component_UiSectionHeader = _sfc_main$2$1;
      if (__props.about) {
        _push(`<section${ssrRenderAttrs(mergeProps({
          id: "about",
          class: "section-spacing relative",
          "data-reveal-section": ""
        }, _attrs))}><div class="section-shell">`);
        _push(ssrRenderComponent(_component_UiSectionHeader, {
          index: "01",
          eyebrow: __props.about.section_subtitle || "About Me",
          title: __props.about.section_title
        }, null, _parent));
        _push(`<div class="grid gap-10 lg:grid-cols-12 lg:gap-12"><div class="lg:col-span-5" data-reveal-item><div class="glass-surface relative overflow-hidden rounded-3xl p-4"><div class="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian-850">`);
        if (unref(portraitSrc)) {
          _push(`<img${ssrRenderAttr("src", unref(portraitSrc))}${ssrRenderAttr("alt", ((_a = __props.profile) == null ? void 0 : _a.full_name) || "Developer portrait")} loading="lazy" class="h-full w-full object-cover">`);
        } else {
          _push(`<div class="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-obsidian-800 to-obsidian-950 p-8 text-center"><span class="font-mono text-4xl font-bold text-cyanlux-400/80">&lt;/&gt;</span><p class="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">${ssrInterpolate(((_b = __props.profile) == null ? void 0 : _b.headline) || "Backend Engineer")}</p></div>`);
        }
        _push(`<div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/70 via-transparent to-transparent"></div></div><div class="mt-4 flex items-center justify-between px-2 pb-1"><div><p class="font-display text-sm font-semibold text-white">${ssrInterpolate((_c = __props.profile) == null ? void 0 : _c.full_name)}</p><p class="font-mono text-xs text-cyanlux-300">${ssrInterpolate((_d = __props.profile) == null ? void 0 : _d.headline)}</p></div>`);
        if ((_e = __props.profile) == null ? void 0 : _e.years_of_experience_label) {
          _push(`<span class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300">${ssrInterpolate(__props.profile.years_of_experience_label)}</span>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div>`);
        if (__props.about.technical_interests && __props.about.technical_interests.length > 0) {
          _push(`<div class="glass-surface mt-6 rounded-3xl p-6"><div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">`);
          _push(ssrRenderComponent(unref(Sparkles), { size: 14 }, null, _parent));
          _push(`<span>Technical Interests</span></div><div class="mt-4 flex flex-wrap gap-2"><!--[-->`);
          ssrRenderList(__props.about.technical_interests, (interest) => {
            _push(`<span class="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-slate-200 transition-colors hover:border-cyanlux-400/40 hover:text-cyanlux-200">${ssrInterpolate(interest)}</span>`);
          });
          _push(`<!--]--></div></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="space-y-8 lg:col-span-7"><div class="glass-surface rounded-3xl p-7 sm:p-9" data-reveal-item><div class="editorial-prose text-base sm:text-[1.05rem]">${(_f = unref(safeBiography)) != null ? _f : ""}</div>`);
        if (__props.about.career_background) {
          _push(`<div class="mt-6 border-t border-white/[0.08] pt-6 text-sm leading-relaxed text-slate-400"><p class="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-400"> Career Background </p><p>${ssrInterpolate(__props.about.career_background)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div><div class="grid gap-5 sm:grid-cols-2" data-reveal-item>`);
        if (__props.about.development_philosophy) {
          _push(`<div class="glass-surface-hover rounded-2xl p-6"><div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyanlux-400/30 bg-cyanlux-400/10 text-cyanlux-300">`);
          _push(ssrRenderComponent(unref(Compass), { size: 18 }, null, _parent));
          _push(`</div><h3 class="font-display text-base font-semibold text-white"> Development Philosophy </h3><p class="mt-2.5 text-sm leading-relaxed text-slate-400">${ssrInterpolate(__props.about.development_philosophy)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        if (__props.about.working_approach) {
          _push(`<div class="glass-surface-hover rounded-2xl p-6"><div class="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">`);
          _push(ssrRenderComponent(unref(Layers), { size: 18 }, null, _parent));
          _push(`</div><h3 class="font-display text-base font-semibold text-white"> Working Approach </h3><p class="mt-2.5 text-sm leading-relaxed text-slate-400">${ssrInterpolate(__props.about.working_approach)}</p></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
        if (__props.about.strengths && __props.about.strengths.length > 0) {
          _push(`<div class="grid gap-4 sm:grid-cols-2" data-reveal-item><!--[-->`);
          ssrRenderList(__props.about.strengths, (strength, idx) => {
            _push(`<div class="group rounded-2xl border border-white/[0.07] bg-obsidian-850/70 p-5 transition-all duration-300 hover:border-cyanlux-400/35 hover:bg-obsidian-800/80"><div class="flex items-start gap-3">`);
            _push(ssrRenderComponent(unref(ShieldCheck), {
              size: 18,
              class: "mt-0.5 shrink-0 text-cyanlux-400"
            }, null, _parent));
            _push(`<div><h4 class="font-display text-sm font-semibold text-white">${ssrInterpolate(strength.title)}</h4><p class="mt-1.5 text-xs leading-relaxed text-slate-400">${ssrInterpolate(strength.description)}</p></div></div></div>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/AboutSection.vue");
  return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "SkillsSection",
  __ssrInlineRender: true,
  props: {
    skills: {},
    categories: {}
  },
  setup(__props) {
    const props = __props;
    const activeCategory = ref("all");
    const availableCategories = computed(() => {
      const withItems = props.categories.filter((cat) => cat.count > 0);
      return [
        { key: "all", label: "All Technologies", count: props.skills.length },
        ...withItems
      ];
    });
    const filteredSkills = computed(() => {
      if (activeCategory.value === "all") {
        return props.skills;
      }
      return props.skills.filter((skill) => skill.category === activeCategory.value);
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiSectionHeader = _sfc_main$2$1;
      const _component_UiTiltCard = _sfc_main$1$1;
      const _component_UiIconRenderer = _sfc_main$b;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "skills",
        class: "section-spacing relative",
        "data-reveal-section": ""
      }, _attrs))}><div class="section-shell">`);
      _push(ssrRenderComponent(_component_UiSectionHeader, {
        index: "02",
        eyebrow: "Technical Capabilities",
        title: "Core Stack & Engineering Ecosystem",
        subtitle: "Dynamically managed technology stack spanning backend systems, REST APIs, relational & in-memory data stores, DevOps workflows, and modern JavaScript frontends."
      }, null, _parent));
      if (unref(availableCategories).length > 1) {
        _push(`<div role="tablist" aria-label="Filter skills by category" class="mb-10 flex flex-wrap gap-2.5"><!--[-->`);
        ssrRenderList(unref(availableCategories), (cat) => {
          _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(activeCategory) === cat.key)} class="${ssrRenderClass([
            unref(activeCategory) === cat.key ? "border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200 shadow-glow-cyan" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white",
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200"
          ])}"><span>${ssrInterpolate(cat.label)}</span><span class="${ssrRenderClass([unref(activeCategory) === cat.key ? "bg-cyanlux-400/20 text-cyanlux-200" : "bg-white/[0.06] text-slate-400", "rounded-full px-1.5 py-0.5 font-mono text-[10px]"])}">${ssrInterpolate(cat.count)}</span></button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(filteredSkills).length === 0) {
        _push(`<div class="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400"> No published skills found for this category yet. </div>`);
      } else {
        _push(`<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(unref(filteredSkills), (skill) => {
          _push(ssrRenderComponent(_component_UiTiltCard, {
            key: skill.id,
            "max-tilt": 4,
            class: "glass-surface-hover group rounded-2xl p-5 sm:p-6",
            "data-reveal-item": ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="relative z-20 flex items-start justify-between gap-4"${_scopeId}><div class="flex items-center gap-3.5"${_scopeId}><div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/25 bg-gradient-to-br from-cyanlux-400/15 to-obsidian-800 text-cyanlux-300 transition-transform duration-300 group-hover:scale-105"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UiIconRenderer, {
                  name: skill.icon,
                  size: 20
                }, null, _parent2, _scopeId));
                _push2(`</div><div${_scopeId}><h3 class="font-display text-base font-semibold text-white"${_scopeId}>${ssrInterpolate(skill.name)}</h3><p class="font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400"${_scopeId}>${ssrInterpolate(skill.category_label)}</p></div></div>`);
                if (skill.proficiency_label) {
                  _push2(`<span class="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-cyanlux-200"${_scopeId}>${ssrInterpolate(skill.proficiency_label)}</span>`);
                } else {
                  _push2(`<!---->`);
                }
                _push2(`</div>`);
                if (skill.description) {
                  _push2(`<p class="relative z-20 mt-4 text-xs leading-relaxed text-slate-400"${_scopeId}>${ssrInterpolate(skill.description)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                if (skill.proficiency_level !== null) {
                  _push2(`<div class="relative z-20 mt-5"${_scopeId}><div class="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]"${_scopeId}><div class="h-full rounded-full bg-gradient-to-r from-cyanlux-400 to-champagne-400 transition-all duration-700" style="${ssrRenderStyle({ width: `${Math.min(100, Math.max(0, skill.proficiency_level))}%` })}"${_scopeId}></div></div></div>`);
                } else {
                  _push2(`<!---->`);
                }
              } else {
                return [
                  createVNode("div", { class: "relative z-20 flex items-start justify-between gap-4" }, [
                    createVNode("div", { class: "flex items-center gap-3.5" }, [
                      createVNode("div", { class: "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/25 bg-gradient-to-br from-cyanlux-400/15 to-obsidian-800 text-cyanlux-300 transition-transform duration-300 group-hover:scale-105" }, [
                        createVNode(_component_UiIconRenderer, {
                          name: skill.icon,
                          size: 20
                        }, null, 8, ["name"])
                      ]),
                      createVNode("div", null, [
                        createVNode("h3", { class: "font-display text-base font-semibold text-white" }, toDisplayString(skill.name), 1),
                        createVNode("p", { class: "font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400" }, toDisplayString(skill.category_label), 1)
                      ])
                    ]),
                    skill.proficiency_label ? (openBlock(), createBlock("span", {
                      key: 0,
                      class: "shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-cyanlux-200"
                    }, toDisplayString(skill.proficiency_label), 1)) : createCommentVNode("", true)
                  ]),
                  skill.description ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "relative z-20 mt-4 text-xs leading-relaxed text-slate-400"
                  }, toDisplayString(skill.description), 1)) : createCommentVNode("", true),
                  skill.proficiency_level !== null ? (openBlock(), createBlock("div", {
                    key: 1,
                    class: "relative z-20 mt-5"
                  }, [
                    createVNode("div", { class: "h-1 w-full overflow-hidden rounded-full bg-white/[0.07]" }, [
                      createVNode("div", {
                        class: "h-full rounded-full bg-gradient-to-r from-cyanlux-400 to-champagne-400 transition-all duration-700",
                        style: { width: `${Math.min(100, Math.max(0, skill.proficiency_level))}%` }
                      }, null, 4)
                    ])
                  ])) : createCommentVNode("", true)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/SkillsSection.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "ExperienceSection",
  __ssrInlineRender: true,
  props: {
    experiences: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiSectionHeader = _sfc_main$2$1;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "experience",
        class: "section-spacing relative",
        "data-reveal-section": ""
      }, _attrs))}><div class="section-shell">`);
      _push(ssrRenderComponent(_component_UiSectionHeader, {
        index: "03",
        eyebrow: "Work Experience",
        title: "Engineering Timeline",
        subtitle: "Career progression across backend API architecture, system maintenance, bug resolution, and performance tuning."
      }, null, _parent));
      if (__props.experiences.length === 0) {
        _push(`<div class="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400"> Work experience entries will appear here once published in the admin dashboard. </div>`);
      } else {
        _push(`<div class="relative pl-6 sm:pl-10"><div class="pointer-events-none absolute top-3 bottom-3 left-2 w-px bg-gradient-to-b from-cyanlux-400/70 via-white/15 to-transparent sm:left-3.5" aria-hidden="true"></div><ol class="space-y-8"><!--[-->`);
        ssrRenderList(__props.experiences, (exp) => {
          _push(`<li class="relative" data-reveal-item><span class="${ssrRenderClass([
            exp.is_current ? "border-cyanlux-300 bg-obsidian-950 shadow-glow-cyan" : "border-white/30 bg-obsidian-900",
            "absolute -left-[1.45rem] top-7 flex h-4 w-4 items-center justify-center rounded-full border-2 sm:-left-[2.15rem]"
          ])}" aria-hidden="true"><span class="${ssrRenderClass([exp.is_current ? "bg-cyanlux-400" : "bg-slate-400", "h-1.5 w-1.5 rounded-full"])}"></span></span><article class="glass-surface-hover rounded-3xl p-6 sm:p-8"><div class="flex flex-wrap items-start justify-between gap-4"><div><div class="flex flex-wrap items-center gap-2.5"><h3 class="font-display text-xl font-bold text-white sm:text-2xl">${ssrInterpolate(exp.job_title)}</h3>`);
          if (exp.is_current) {
            _push(`<span class="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-emerald-300"> Current </span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div><div class="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-300"><span class="inline-flex items-center gap-1.5 font-medium text-cyanlux-300">`);
          _push(ssrRenderComponent(unref(Briefcase), { size: 14 }, null, _parent));
          _push(`<span>${ssrInterpolate(exp.company_name)}</span></span>`);
          if (exp.employment_type) {
            _push(`<span class="text-slate-400"> \xB7 ${ssrInterpolate(exp.employment_type)}</span>`);
          } else {
            _push(`<!---->`);
          }
          if (exp.location) {
            _push(`<span class="inline-flex items-center gap-1 text-slate-400">`);
            _push(ssrRenderComponent(unref(MapPin), { size: 13 }, null, _parent));
            _push(`<span>${ssrInterpolate(exp.location)}</span></span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</div></div><span class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-xs text-slate-200">`);
          _push(ssrRenderComponent(unref(Calendar), {
            size: 13,
            class: "text-cyanlux-400"
          }, null, _parent));
          _push(`<span>${ssrInterpolate(exp.period_label)}</span></span></div>`);
          if (exp.description) {
            _push(`<p class="mt-5 text-sm leading-relaxed text-slate-300">${ssrInterpolate(exp.description)}</p>`);
          } else {
            _push(`<!---->`);
          }
          if (exp.responsibilities && exp.responsibilities.length > 0) {
            _push(`<div class="mt-6"><p class="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-400"> Key Responsibilities </p><ul class="mt-3 space-y-2.5"><!--[-->`);
            ssrRenderList(exp.responsibilities, (item, index) => {
              _push(`<li class="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300">`);
              _push(ssrRenderComponent(unref(CheckCircle2), {
                size: 16,
                class: "mt-0.5 shrink-0 text-cyanlux-400"
              }, null, _parent));
              _push(`<span>${ssrInterpolate(item)}</span></li>`);
            });
            _push(`<!--]--></ul></div>`);
          } else {
            _push(`<!---->`);
          }
          if (exp.achievements && exp.achievements.length > 0) {
            _push(`<div class="mt-6 rounded-2xl border border-champagne-400/20 bg-champagne-400/[0.05] p-4"><p class="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-champagne-300">`);
            _push(ssrRenderComponent(unref(Sparkles), { size: 13 }, null, _parent));
            _push(`<span>Highlights</span></p><ul class="mt-2.5 space-y-1.5 text-sm text-slate-200"><!--[-->`);
            ssrRenderList(exp.achievements, (ach, index) => {
              _push(`<li> \u2022 ${ssrInterpolate(ach)}</li>`);
            });
            _push(`<!--]--></ul></div>`);
          } else {
            _push(`<!---->`);
          }
          if (exp.technologies && exp.technologies.length > 0) {
            _push(`<div class="mt-6 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5"><!--[-->`);
            ssrRenderList(exp.technologies, (tech) => {
              _push(`<span class="rounded-lg border border-white/10 bg-obsidian-950/60 px-3 py-1 font-mono text-[11px] text-slate-300">${ssrInterpolate(tech)}</span>`);
            });
            _push(`<!--]--></div>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</article></li>`);
        });
        _push(`<!--]--></ol></div>`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/ExperienceSection.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "FeaturedProjectsSection",
  __ssrInlineRender: true,
  props: {
    projects: {},
    categories: {}
  },
  setup(__props) {
    const props = __props;
    const activeCategory = ref("all");
    const filteredProjects = computed(() => {
      if (activeCategory.value === "all") {
        return props.projects;
      }
      return props.projects.filter(
        (project) => project.categories.some((cat) => cat.slug === activeCategory.value)
      );
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiSectionHeader = _sfc_main$2$1;
      const _component_NuxtLink = __nuxt_component_0$1;
      const _component_ProjectsProjectCard = _sfc_main$c;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "projects",
        class: "section-spacing relative",
        "data-reveal-section": ""
      }, _attrs))}><div class="section-shell"><div class="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">`);
      _push(ssrRenderComponent(_component_UiSectionHeader, {
        index: "04",
        eyebrow: "Selected Systems",
        title: "Featured Architecture & Projects",
        subtitle: "Production backend systems and full-stack platforms spanning sports, digital news, lottery operations, and enterprise HRM.",
        class: "!mb-0"
      }, null, _parent));
      _push(ssrRenderComponent(_component_NuxtLink, {
        to: "/projects",
        class: "btn-secondary shrink-0 self-start lg:self-end"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span${_scopeId}>View All Projects</span>`);
            _push2(ssrRenderComponent(unref(ArrowRight), { size: 16 }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode("span", null, "View All Projects"),
              createVNode(unref(ArrowRight), { size: 16 })
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
      if (__props.categories.length > 0) {
        _push(`<div role="tablist" aria-label="Filter projects by category" class="mb-10 flex flex-wrap gap-2.5"><button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(activeCategory) === "all")} class="${ssrRenderClass([
          unref(activeCategory) === "all" ? "border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200 shadow-glow-cyan" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white",
          "rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200"
        ])}"> All Domains </button><!--[-->`);
        ssrRenderList(__props.categories, (cat) => {
          _push(`<button type="button" role="tab"${ssrRenderAttr("aria-selected", unref(activeCategory) === cat.slug)} class="${ssrRenderClass([
            unref(activeCategory) === cat.slug ? "border-cyanlux-400/60 bg-cyanlux-400/15 text-cyanlux-200 shadow-glow-cyan" : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white",
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200"
          ])}"><span>${ssrInterpolate(cat.name)}</span>`);
          if (cat.projects_count !== void 0) {
            _push(`<span class="rounded-full bg-white/[0.07] px-1.5 py-0.5 font-mono text-[10px] text-slate-300">${ssrInterpolate(cat.projects_count)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(filteredProjects).length === 0) {
        _push(`<div class="glass-surface rounded-3xl p-12 text-center text-sm text-slate-400"> No published projects match this category right now. </div>`);
      } else {
        _push(`<div class="grid gap-7 md:grid-cols-2"><!--[-->`);
        ssrRenderList(unref(filteredProjects), (project) => {
          _push(`<div data-reveal-item>`);
          _push(ssrRenderComponent(_component_ProjectsProjectCard, { project }, null, _parent));
          _push(`</div>`);
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/FeaturedProjectsSection.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "ServicesSection",
  __ssrInlineRender: true,
  props: {
    services: {}
  },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiSectionHeader = _sfc_main$2$1;
      const _component_UiTiltCard = _sfc_main$1$1;
      const _component_UiIconRenderer = _sfc_main$b;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "services",
        class: "section-spacing relative",
        "data-reveal-section": ""
      }, _attrs))}><div class="section-shell">`);
      _push(ssrRenderComponent(_component_UiSectionHeader, {
        index: "05",
        eyebrow: "Engineering Services",
        title: "Backend Capabilities & Technical Delivery",
        subtitle: "Specialized PHP & Laravel engineering tailored for API platforms, relational data architecture, third-party integrations, and system performance."
      }, null, _parent));
      if (__props.services.length === 0) {
        _push(`<div class="glass-surface rounded-2xl p-10 text-center text-sm text-slate-400"> Services will appear here once published via the admin panel. </div>`);
      } else {
        _push(`<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(__props.services, (service, idx) => {
          _push(ssrRenderComponent(_component_UiTiltCard, {
            key: service.id,
            "max-tilt": 4,
            class: "glass-surface-hover group flex h-full flex-col rounded-3xl p-7",
            "data-reveal-item": ""
          }, {
            default: withCtx((_, _push2, _parent2, _scopeId) => {
              if (_push2) {
                _push2(`<div class="relative z-20 flex items-center justify-between"${_scopeId}><div class="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyanlux-400/25 bg-gradient-to-br from-cyanlux-400/20 to-obsidian-800 text-cyanlux-300 transition-transform duration-300 group-hover:scale-105"${_scopeId}>`);
                _push2(ssrRenderComponent(_component_UiIconRenderer, {
                  name: service.icon || "server",
                  size: 22
                }, null, _parent2, _scopeId));
                _push2(`</div><span class="font-mono text-xs text-slate-500"${_scopeId}> 0${ssrInterpolate(idx + 1)}</span></div><h3 class="relative z-20 mt-6 font-display text-xl font-bold text-white"${_scopeId}>${ssrInterpolate(service.title)}</h3><p class="relative z-20 mt-3 text-sm leading-relaxed text-slate-300/90"${_scopeId}>${ssrInterpolate(service.short_description)}</p>`);
                if (service.description) {
                  _push2(`<p class="relative z-20 mt-3 text-xs leading-relaxed text-slate-400"${_scopeId}>${ssrInterpolate(service.description)}</p>`);
                } else {
                  _push2(`<!---->`);
                }
                if (service.deliverables && service.deliverables.length > 0) {
                  _push2(`<ul class="relative z-20 mt-auto space-y-2 border-t border-white/[0.07] pt-5"${_scopeId}><!--[-->`);
                  ssrRenderList(service.deliverables, (item, itemIdx) => {
                    _push2(`<li class="flex items-center gap-2.5 text-xs text-slate-300"${_scopeId}><span class="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyanlux-400/15 text-cyanlux-300"${_scopeId}>`);
                    _push2(ssrRenderComponent(unref(Check), { size: 11 }, null, _parent2, _scopeId));
                    _push2(`</span><span${_scopeId}>${ssrInterpolate(item)}</span></li>`);
                  });
                  _push2(`<!--]--></ul>`);
                } else {
                  _push2(`<!---->`);
                }
              } else {
                return [
                  createVNode("div", { class: "relative z-20 flex items-center justify-between" }, [
                    createVNode("div", { class: "flex h-12 w-12 items-center justify-center rounded-2xl border border-cyanlux-400/25 bg-gradient-to-br from-cyanlux-400/20 to-obsidian-800 text-cyanlux-300 transition-transform duration-300 group-hover:scale-105" }, [
                      createVNode(_component_UiIconRenderer, {
                        name: service.icon || "server",
                        size: 22
                      }, null, 8, ["name"])
                    ]),
                    createVNode("span", { class: "font-mono text-xs text-slate-500" }, " 0" + toDisplayString(idx + 1), 1)
                  ]),
                  createVNode("h3", { class: "relative z-20 mt-6 font-display text-xl font-bold text-white" }, toDisplayString(service.title), 1),
                  createVNode("p", { class: "relative z-20 mt-3 text-sm leading-relaxed text-slate-300/90" }, toDisplayString(service.short_description), 1),
                  service.description ? (openBlock(), createBlock("p", {
                    key: 0,
                    class: "relative z-20 mt-3 text-xs leading-relaxed text-slate-400"
                  }, toDisplayString(service.description), 1)) : createCommentVNode("", true),
                  service.deliverables && service.deliverables.length > 0 ? (openBlock(), createBlock("ul", {
                    key: 1,
                    class: "relative z-20 mt-auto space-y-2 border-t border-white/[0.07] pt-5"
                  }, [
                    (openBlock(true), createBlock(Fragment, null, renderList(service.deliverables, (item, itemIdx) => {
                      return openBlock(), createBlock("li", {
                        key: itemIdx,
                        class: "flex items-center gap-2.5 text-xs text-slate-300"
                      }, [
                        createVNode("span", { class: "flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyanlux-400/15 text-cyanlux-300" }, [
                          createVNode(unref(Check), { size: 11 })
                        ]),
                        createVNode("span", null, toDisplayString(item), 1)
                      ]);
                    }), 128))
                  ])) : createCommentVNode("", true)
                ];
              }
            }),
            _: 2
          }, _parent));
        });
        _push(`<!--]--></div>`);
      }
      _push(`</div></section>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/ServicesSection.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "EducationSection",
  __ssrInlineRender: true,
  props: {
    educations: {},
    certifications: {},
    settings: {}
  },
  setup(__props) {
    const props = __props;
    const showEducationList = computed(
      () => {
        var _a;
        return ((_a = props.settings) == null ? void 0 : _a.show_education) !== false && props.educations.length > 0;
      }
    );
    const showCertificationList = computed(
      () => {
        var _a;
        return ((_a = props.settings) == null ? void 0 : _a.show_certifications) !== false && props.certifications.length > 0;
      }
    );
    const hasContent = computed(() => showEducationList.value || showCertificationList.value);
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiSectionHeader = _sfc_main$2$1;
      if (unref(hasContent)) {
        _push(`<section${ssrRenderAttrs(mergeProps({
          id: "education",
          class: "section-spacing relative",
          "data-reveal-section": ""
        }, _attrs))}><div class="section-shell">`);
        _push(ssrRenderComponent(_component_UiSectionHeader, {
          index: "06",
          eyebrow: "Credentials",
          title: "Education & Certifications",
          subtitle: "Academic foundation and verified professional credentials maintained directly through the CMS."
        }, null, _parent));
        _push(`<div class="${ssrRenderClass([unref(showEducationList) && unref(showCertificationList) ? "lg:grid-cols-2" : "lg:grid-cols-1 max-w-4xl", "grid gap-8"])}">`);
        if (unref(showEducationList)) {
          _push(`<div class="space-y-5"><div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-cyanlux-300">`);
          _push(ssrRenderComponent(unref(GraduationCap), { size: 16 }, null, _parent));
          _push(`<span>Academic Background</span></div><!--[-->`);
          ssrRenderList(__props.educations, (edu) => {
            _push(`<article class="glass-surface-hover rounded-3xl p-6 sm:p-7" data-reveal-item><div class="flex flex-wrap items-start justify-between gap-3"><div><h3 class="font-display text-lg font-bold text-white sm:text-xl">${ssrInterpolate(edu.degree)}</h3><p class="mt-1 text-sm font-medium text-cyanlux-300">${ssrInterpolate(edu.institution)}</p>`);
            if (edu.field_of_study) {
              _push(`<p class="mt-1 text-xs text-slate-400">${ssrInterpolate(edu.field_of_study)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
            if (edu.start_year || edu.end_year) {
              _push(`<span class="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">${ssrInterpolate([edu.start_year, edu.end_year].filter(Boolean).join(" \u2014 "))}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
            if (edu.location) {
              _push(`<p class="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-400">`);
              _push(ssrRenderComponent(unref(MapPin), { size: 12 }, null, _parent));
              _push(`<span>${ssrInterpolate(edu.location)}</span></p>`);
            } else {
              _push(`<!---->`);
            }
            if (edu.description) {
              _push(`<p class="mt-4 text-sm leading-relaxed text-slate-400">${ssrInterpolate(edu.description)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</article>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        if (unref(showCertificationList)) {
          _push(`<div class="space-y-5"><div class="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-champagne-300">`);
          _push(ssrRenderComponent(unref(Award), { size: 16 }, null, _parent));
          _push(`<span>Certifications</span></div><!--[-->`);
          ssrRenderList(__props.certifications, (cert) => {
            _push(`<article class="glass-surface-hover rounded-3xl p-6 sm:p-7" data-reveal-item><div class="flex items-start justify-between gap-4"><div><h3 class="font-display text-lg font-bold text-white">${ssrInterpolate(cert.title)}</h3><p class="mt-1 text-sm font-medium text-champagne-300">${ssrInterpolate(cert.issuer)}</p></div>`);
            if (cert.credential_url) {
              _push(`<a${ssrRenderAttr("href", cert.credential_url)} target="_blank" rel="noopener noreferrer" class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-slate-300 transition-colors hover:border-cyanlux-400/50 hover:text-cyanlux-300" aria-label="Verify credential">`);
              _push(ssrRenderComponent(unref(ExternalLink), { size: 15 }, null, _parent));
              _push(`</a>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div><div class="mt-3 flex flex-wrap gap-3 font-mono text-[11px] text-slate-400">`);
            if (cert.issue_date) {
              _push(`<span>Issued: ${ssrInterpolate(cert.issue_date)}</span>`);
            } else {
              _push(`<!---->`);
            }
            if (cert.credential_id) {
              _push(`<span>ID: ${ssrInterpolate(cert.credential_id)}</span>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</div>`);
            if (cert.description) {
              _push(`<p class="mt-3 text-sm leading-relaxed text-slate-400">${ssrInterpolate(cert.description)}</p>`);
            } else {
              _push(`<!---->`);
            }
            _push(`</article>`);
          });
          _push(`<!--]--></div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/EducationSection.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "TestimonialsSection",
  __ssrInlineRender: true,
  props: {
    testimonials: {},
    settings: {}
  },
  setup(__props) {
    const props = __props;
    const shouldRender = computed(
      () => {
        var _a;
        return ((_a = props.settings) == null ? void 0 : _a.show_testimonials) !== false && props.testimonials.length > 0;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_UiSectionHeader = _sfc_main$2$1;
      if (unref(shouldRender)) {
        _push(`<section${ssrRenderAttrs(mergeProps({
          id: "testimonials",
          class: "section-spacing relative",
          "data-reveal-section": ""
        }, _attrs))}><div class="section-shell">`);
        _push(ssrRenderComponent(_component_UiSectionHeader, {
          index: "07",
          eyebrow: "Endorsements",
          title: "Colleague & Client Testimonials",
          subtitle: "Verified recommendations published through the administration dashboard."
        }, null, _parent));
        _push(`<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
        ssrRenderList(__props.testimonials, (item) => {
          _push(`<article class="glass-surface-hover flex h-full flex-col rounded-3xl p-7" data-reveal-item>`);
          _push(ssrRenderComponent(unref(Quote), {
            size: 26,
            class: "text-cyanlux-400/50"
          }, null, _parent));
          _push(`<blockquote class="mt-5 flex-1 text-sm leading-relaxed text-slate-200"> \u201C${ssrInterpolate(item.content)}\u201D </blockquote><div class="mt-6 flex items-center gap-3.5 border-t border-white/[0.08] pt-5">`);
          if (item.avatar_url) {
            _push(`<img${ssrRenderAttr("src", item.avatar_url)}${ssrRenderAttr("alt", item.author_name)} loading="lazy" class="h-11 w-11 rounded-full border border-white/15 object-cover">`);
          } else {
            _push(`<div class="flex h-11 w-11 items-center justify-center rounded-full border border-cyanlux-400/30 bg-cyanlux-400/10 font-display text-sm font-bold text-cyanlux-300">${ssrInterpolate(item.author_name.slice(0, 1).toUpperCase())}</div>`);
          }
          _push(`<div><p class="font-display text-sm font-semibold text-white">${ssrInterpolate(item.author_name)}</p><p class="text-xs text-slate-400">${ssrInterpolate(item.author_title)}`);
          if (item.company) {
            _push(`<span> \xB7 ${ssrInterpolate(item.company)}</span>`);
          } else {
            _push(`<!---->`);
          }
          _push(`</p></div></div></article>`);
        });
        _push(`<!--]--></div></div></section>`);
      } else {
        _push(`<!---->`);
      }
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/TestimonialsSection.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
function validateContactForm(payload) {
  const errors = {};
  if (!payload.name || payload.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!payload.email || !emailRegex.test(payload.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!payload.subject || payload.subject.trim().length < 3) {
    errors.subject = "Please enter a subject (at least 3 characters).";
  }
  if (!payload.message || payload.message.trim().length < 10) {
    errors.message = "Please write at least 10 characters so I can respond meaningfully.";
  }
  return errors;
}
function useContact() {
  const baseURL = useApiBase();
  const isSubmitting = ref(false);
  const successMessage = ref(null);
  const generalError = ref(null);
  const fieldErrors = ref({});
  async function submitContact(payload) {
    var _a, _b;
    successMessage.value = null;
    generalError.value = null;
    fieldErrors.value = {};
    const clientErrors = validateContactForm(payload);
    if (Object.keys(clientErrors).length > 0) {
      fieldErrors.value = clientErrors;
      return false;
    }
    isSubmitting.value = true;
    try {
      const response = await $fetch("/contact", {
        baseURL,
        method: "POST",
        body: payload
      });
      successMessage.value = response.message || "Your message has been sent successfully.";
      return true;
    } catch (error) {
      const err = error;
      if ((err == null ? void 0 : err.statusCode) === 422 && ((_a = err.data) == null ? void 0 : _a.errors)) {
        const mapped = {};
        for (const [key, messages] of Object.entries(err.data.errors)) {
          if (key === "name" || key === "email" || key === "subject" || key === "message") {
            mapped[key] = messages[0];
          }
        }
        fieldErrors.value = mapped;
        generalError.value = err.data.message || "Please review the highlighted fields.";
      } else if ((err == null ? void 0 : err.statusCode) === 429) {
        generalError.value = "Too many messages sent in a short window. Please wait a minute and try again.";
      } else {
        generalError.value = ((_b = err == null ? void 0 : err.data) == null ? void 0 : _b.message) || "Unable to send your message right now. Please try again shortly.";
      }
      return false;
    } finally {
      isSubmitting.value = false;
    }
  }
  function resetFeedback() {
    successMessage.value = null;
    generalError.value = null;
    fieldErrors.value = {};
  }
  return {
    isSubmitting,
    successMessage,
    generalError,
    fieldErrors,
    submitContact,
    resetFeedback
  };
}
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "ContactSection",
  __ssrInlineRender: true,
  props: {
    profile: {},
    settings: {},
    socialLinks: {}
  },
  setup(__props) {
    const props = __props;
    const { prefersReducedMotion, webglSupported } = useMotionPreference();
    const {
      isSubmitting,
      successMessage,
      generalError,
      fieldErrors
    } = useContact();
    const form = reactive({
      name: "",
      email: "",
      subject: "",
      message: "",
      website: ""
      // Honeypot field
    });
    ref(Date.now());
    const contactEmail = computed(() => {
      var _a, _b;
      return ((_a = props.settings) == null ? void 0 : _a.contact_email) || ((_b = props.profile) == null ? void 0 : _b.email) || null;
    });
    const contactPhone = computed(() => {
      var _a, _b;
      return ((_a = props.settings) == null ? void 0 : _a.contact_phone) || ((_b = props.profile) == null ? void 0 : _b.phone) || null;
    });
    const contactLocation = computed(() => {
      var _a, _b;
      return ((_a = props.settings) == null ? void 0 : _a.contact_location) || ((_b = props.profile) == null ? void 0 : _b.location) || null;
    });
    computed(
      () => {
        var _a;
        return ((_a = props.settings) == null ? void 0 : _a.enable_3d_effects) !== false && webglSupported.value && !prefersReducedMotion.value;
      }
    );
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0$2;
      const _component_UiSectionHeader = _sfc_main$2$1;
      const _component_UiIconRenderer = _sfc_main$b;
      _push(`<section${ssrRenderAttrs(mergeProps({
        id: "contact",
        class: "section-spacing relative overflow-hidden",
        "data-reveal-section": ""
      }, _attrs))}><div class="pointer-events-none absolute inset-0 opacity-45" aria-hidden="true">`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(`</div><div class="section-shell relative z-10">`);
      _push(ssrRenderComponent(_component_UiSectionHeader, {
        index: "08",
        eyebrow: "Initiate Conversation",
        title: "Let\u2019s Architect Your Next System",
        subtitle: "Have a backend architecture challenge, API integration, performance bottleneck, or engineering opportunity? Send a message directly into my inbox."
      }, null, _parent));
      _push(`<div class="grid gap-8 lg:grid-cols-12"><div class="space-y-5 lg:col-span-5" data-reveal-item><div class="glass-surface rounded-3xl p-7 sm:p-8"><p class="font-mono text-[11px] uppercase tracking-[0.2em] text-cyanlux-300"> Direct Channels </p><h3 class="mt-3 font-display text-2xl font-bold text-white"> Direct &amp; Reliable Communication </h3><p class="mt-3 text-sm leading-relaxed text-slate-400"> All inquiries submitted through this form are validated and persisted securely through the Laravel REST API and reviewed in the Filament inbox. </p><div class="mt-7 space-y-4">`);
      if (unref(contactEmail)) {
        _push(`<a${ssrRenderAttr("href", `mailto:${unref(contactEmail)}`)} class="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-cyanlux-400/40 hover:bg-cyanlux-400/[0.06]"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/30 bg-cyanlux-400/10 text-cyanlux-300">`);
        _push(ssrRenderComponent(unref(Mail), { size: 18 }, null, _parent));
        _push(`</span><div class="min-w-0"><p class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Email</p><p class="truncate text-sm font-medium text-white">${ssrInterpolate(unref(contactEmail))}</p></div></a>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(contactPhone)) {
        _push(`<a${ssrRenderAttr("href", `tel:${unref(contactPhone)}`)} class="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4 transition-all hover:border-cyanlux-400/40 hover:bg-cyanlux-400/[0.06]"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyanlux-400/30 bg-cyanlux-400/10 text-cyanlux-300">`);
        _push(ssrRenderComponent(unref(Phone), { size: 18 }, null, _parent));
        _push(`</span><div><p class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Phone</p><p class="text-sm font-medium text-white">${ssrInterpolate(unref(contactPhone))}</p></div></a>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(contactLocation)) {
        _push(`<div class="flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-4"><span class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-champagne-400/30 bg-champagne-400/10 text-champagne-300">`);
        _push(ssrRenderComponent(unref(MapPin), { size: 18 }, null, _parent));
        _push(`</span><div><p class="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Location</p><p class="text-sm font-medium text-white">${ssrInterpolate(unref(contactLocation))}</p></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
      if (__props.socialLinks.length > 0) {
        _push(`<div class="mt-7 border-t border-white/[0.08] pt-6"><p class="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500"> Social Profiles </p><div class="mt-3.5 flex flex-wrap gap-2.5"><!--[-->`);
        ssrRenderList(__props.socialLinks, (link) => {
          _push(`<a${ssrRenderAttr("href", link.url)}${ssrRenderAttr("target", link.url.startsWith("mailto:") ? void 0 : "_blank")}${ssrRenderAttr("rel", link.url.startsWith("mailto:") ? void 0 : "noopener noreferrer")} class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-200 transition-all hover:border-cyanlux-400/50 hover:bg-cyanlux-400/10 hover:text-cyanlux-200">`);
          _push(ssrRenderComponent(_component_UiIconRenderer, {
            name: link.icon || link.platform,
            size: 15
          }, null, _parent));
          _push(`<span>${ssrInterpolate(link.label)}</span></a>`);
        });
        _push(`<!--]--></div></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="lg:col-span-7" data-reveal-item><form novalidate class="glass-surface rounded-3xl p-7 sm:p-9"><div class="hidden" aria-hidden="true"><label for="contact-website">Website</label><input id="contact-website"${ssrRenderAttr("value", unref(form).website)} type="text" name="website" tabindex="-1" autocomplete="off"></div>`);
      if (unref(successMessage)) {
        _push(`<div role="status" class="mb-6 flex items-start gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-400/10 p-4 text-sm text-emerald-200">`);
        _push(ssrRenderComponent(unref(CheckCircle2), {
          size: 18,
          class: "mt-0.5 shrink-0 text-emerald-400"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(unref(successMessage))}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      if (unref(generalError)) {
        _push(`<div role="alert" class="mb-6 flex items-start gap-3 rounded-2xl border border-rose-400/35 bg-rose-400/10 p-4 text-sm text-rose-200">`);
        _push(ssrRenderComponent(unref(AlertCircle), {
          size: 18,
          class: "mt-0.5 shrink-0 text-rose-400"
        }, null, _parent));
        _push(`<span>${ssrInterpolate(unref(generalError))}</span></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`<div class="grid gap-5 sm:grid-cols-2"><div><label for="contact-name" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"> Your Name * </label><input id="contact-name"${ssrRenderAttr("value", unref(form).name)} type="text" required autocomplete="name" placeholder="Alex Morgan" class="${ssrRenderClass([unref(fieldErrors).name ? "border-rose-400/70" : "border-white/10 focus:border-cyanlux-400/60", "mt-2 w-full rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"])}">`);
      if (unref(fieldErrors).name) {
        _push(`<p class="mt-1.5 text-xs text-rose-300">${ssrInterpolate(unref(fieldErrors).name)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div><label for="contact-email" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"> Email Address * </label><input id="contact-email"${ssrRenderAttr("value", unref(form).email)} type="email" required autocomplete="email" placeholder="you@company.com" class="${ssrRenderClass([unref(fieldErrors).email ? "border-rose-400/70" : "border-white/10 focus:border-cyanlux-400/60", "mt-2 w-full rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"])}">`);
      if (unref(fieldErrors).email) {
        _push(`<p class="mt-1.5 text-xs text-rose-300">${ssrInterpolate(unref(fieldErrors).email)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div></div><div class="mt-5"><label for="contact-subject" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"> Subject * </label><input id="contact-subject"${ssrRenderAttr("value", unref(form).subject)} type="text" required placeholder="Laravel API project, consultation, or engineering role" class="${ssrRenderClass([unref(fieldErrors).subject ? "border-rose-400/70" : "border-white/10 focus:border-cyanlux-400/60", "mt-2 w-full rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"])}">`);
      if (unref(fieldErrors).subject) {
        _push(`<p class="mt-1.5 text-xs text-rose-300">${ssrInterpolate(unref(fieldErrors).subject)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-5"><label for="contact-message" class="block font-mono text-[11px] uppercase tracking-[0.18em] text-slate-300"> Message * </label><textarea id="contact-message" rows="5" required placeholder="Share your goals, technical stack, timeline, or how I can help..." class="${ssrRenderClass([unref(fieldErrors).message ? "border-rose-400/70" : "border-white/10 focus:border-cyanlux-400/60", "mt-2 w-full resize-y rounded-xl border bg-obsidian-950/70 px-4 py-3.5 text-sm text-white placeholder-slate-500 transition-colors focus:outline-none focus:ring-2 focus:ring-cyanlux-400/50"])}">${ssrInterpolate(unref(form).message)}</textarea>`);
      if (unref(fieldErrors).message) {
        _push(`<p class="mt-1.5 text-xs text-rose-300">${ssrInterpolate(unref(fieldErrors).message)}</p>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><div class="mt-7 flex flex-wrap items-center justify-between gap-4"><p class="font-mono text-[11px] text-slate-500"> Protected by server validation &amp; rate limiting. </p><button type="submit"${ssrIncludeBooleanAttr(unref(isSubmitting)) ? " disabled" : ""} class="btn-primary disabled:cursor-not-allowed disabled:opacity-60">`);
      if (unref(isSubmitting)) {
        _push(ssrRenderComponent(unref(Loader2), {
          size: 16,
          class: "animate-spin"
        }, null, _parent));
      } else {
        _push(ssrRenderComponent(unref(Send), { size: 15 }, null, _parent));
      }
      _push(`<span>${ssrInterpolate(unref(isSubmitting) ? "Sending..." : "Send Message")}</span></button></div></form></div></div></div></section>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/sections/ContactSection.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
function useHero() {
  const baseURL = useApiBase();
  return useFetch(
    "/hero",
    {
      key: "portfolio:hero",
      baseURL,
      default: () => ({ data: null })
    },
    "$8OleyN-2be"
    /* nuxt-injected */
  );
}
function useAbout() {
  const baseURL = useApiBase();
  return useFetch(
    "/about",
    {
      key: "portfolio:about",
      baseURL,
      default: () => ({ data: null })
    },
    "$mhBtqB72NU"
    /* nuxt-injected */
  );
}
function useSkills(options) {
  const baseURL = useApiBase();
  const query = computed(() => {
    const params = {};
    return params;
  });
  return useFetch(
    "/skills",
    {
      key: computed(() => `portfolio:skills:${JSON.stringify(query.value)}`),
      baseURL,
      query,
      default: () => ({
        data: [],
        meta: { total: 0, categories: [] }
      })
    },
    "$d_1ze3mdfG"
    /* nuxt-injected */
  );
}
function useExperiences() {
  const baseURL = useApiBase();
  return useFetch(
    "/experiences",
    {
      key: "portfolio:experiences",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$XHcH9Bouba"
    /* nuxt-injected */
  );
}
function useServices() {
  const baseURL = useApiBase();
  return useFetch(
    "/services",
    {
      key: "portfolio:services",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$qNtVsfdjyG"
    /* nuxt-injected */
  );
}
function useEducations() {
  const baseURL = useApiBase();
  return useFetch(
    "/educations",
    {
      key: "portfolio:educations",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$WHYkrIUday"
    /* nuxt-injected */
  );
}
function useCertifications() {
  const baseURL = useApiBase();
  return useFetch(
    "/certifications",
    {
      key: "portfolio:certifications",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$hXo8Is5Qy5"
    /* nuxt-injected */
  );
}
function useTestimonials() {
  const baseURL = useApiBase();
  return useFetch(
    "/testimonials",
    {
      key: "portfolio:testimonials",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$92Ek4ZXxwY"
    /* nuxt-injected */
  );
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  async setup(__props) {
    let __temp, __restore;
    const config = useRuntimeConfig();
    useUiStore();
    useMotionPreference();
    const pageRoot = ref(null);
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
      { data: seoRes }
    ] = ([__temp, __restore] = withAsyncContext(() => Promise.all([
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
      useSeo("home")
    ])), __temp = await __temp, __restore(), __temp);
    const profile = computed(() => {
      var _a, _b;
      return (_b = (_a = profileRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const settings = computed(() => {
      var _a, _b;
      return (_b = (_a = settingsRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const hero = computed(() => {
      var _a, _b;
      return (_b = (_a = heroRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const about = computed(() => {
      var _a, _b;
      return (_b = (_a = aboutRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const skills = computed(() => {
      var _a, _b;
      return (_b = (_a = skillsRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const skillCategories = computed(() => {
      var _a, _b, _c;
      return (_c = (_b = (_a = skillsRes.value) == null ? void 0 : _a.meta) == null ? void 0 : _b.categories) != null ? _c : [];
    });
    const experiences = computed(() => {
      var _a, _b;
      return (_b = (_a = experiencesRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const projects = computed(() => {
      var _a, _b;
      return (_b = (_a = projectsRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const projectCategories = computed(() => {
      var _a, _b;
      return (_b = (_a = categoriesRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const services = computed(() => {
      var _a, _b;
      return (_b = (_a = servicesRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const educations = computed(() => {
      var _a, _b;
      return (_b = (_a = educationsRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const certifications = computed(() => {
      var _a, _b;
      return (_b = (_a = certificationsRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const testimonials = computed(() => {
      var _a, _b;
      return (_b = (_a = testimonialsRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const socialLinks = computed(() => {
      var _a, _b;
      return (_b = (_a = socialLinksRes.value) == null ? void 0 : _a.data) != null ? _b : [];
    });
    const seo = computed(() => {
      var _a, _b;
      return (_b = (_a = seoRes.value) == null ? void 0 : _a.data) != null ? _b : null;
    });
    const siteUrl = String(config.public.siteUrl || "http://localhost:3010").replace(/\/+$/, "");
    useSeoMeta({
      title: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.meta_title) || ((_b = settings.value) == null ? void 0 : _b.site_name) || "PHP Backend Developer Portfolio";
      },
      description: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.meta_description) || ((_b = profile.value) == null ? void 0 : _b.short_bio) || "";
      },
      keywords: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.meta_keywords) || void 0;
      },
      robots: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.robots) || "index, follow";
      },
      ogTitle: () => {
        var _a, _b, _c;
        return ((_a = seo.value) == null ? void 0 : _a.og_title) || ((_b = seo.value) == null ? void 0 : _b.meta_title) || ((_c = settings.value) == null ? void 0 : _c.site_name) || "";
      },
      ogDescription: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.og_description) || ((_b = seo.value) == null ? void 0 : _b.meta_description) || "";
      },
      ogType: "website",
      ogUrl: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.canonical_url) || `${siteUrl}/`;
      },
      ogImage: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.og_image_url) || void 0;
      },
      twitterCard: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.twitter_card) || "summary_large_image";
      },
      twitterTitle: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.og_title) || ((_b = seo.value) == null ? void 0 : _b.meta_title) || "";
      },
      twitterDescription: () => {
        var _a, _b;
        return ((_a = seo.value) == null ? void 0 : _a.og_description) || ((_b = seo.value) == null ? void 0 : _b.meta_description) || "";
      },
      twitterImage: () => {
        var _a;
        return ((_a = seo.value) == null ? void 0 : _a.og_image_url) || void 0;
      }
    });
    useHead(() => {
      var _a;
      return {
        link: [
          { rel: "canonical", href: ((_a = seo.value) == null ? void 0 : _a.canonical_url) || `${siteUrl}/` }
        ],
        script: profile.value ? [
          {
            type: "application/ld+json",
            innerHTML: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: profile.value.full_name,
              jobTitle: profile.value.headline,
              description: profile.value.short_bio,
              url: siteUrl,
              sameAs: socialLinks.value.map((item) => item.url).filter((url) => url.startsWith("http://") || url.startsWith("https://"))
            })
          }
        ] : []
      };
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_SectionsHeroSection = _sfc_main$9;
      const _component_SectionsAboutSection = _sfc_main$8;
      const _component_SectionsSkillsSection = _sfc_main$7;
      const _component_SectionsExperienceSection = _sfc_main$6;
      const _component_SectionsFeaturedProjectsSection = _sfc_main$5;
      const _component_SectionsServicesSection = _sfc_main$4;
      const _component_SectionsEducationSection = _sfc_main$3;
      const _component_SectionsTestimonialsSection = _sfc_main$2;
      const _component_SectionsContactSection = _sfc_main$1;
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref_key: "pageRoot",
        ref: pageRoot
      }, _attrs))}>`);
      _push(ssrRenderComponent(_component_SectionsHeroSection, {
        hero: unref(hero),
        profile: unref(profile),
        settings: unref(settings),
        "social-links": unref(socialLinks)
      }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsAboutSection, {
        about: unref(about),
        profile: unref(profile)
      }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsSkillsSection, {
        skills: unref(skills),
        categories: unref(skillCategories)
      }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsExperienceSection, { experiences: unref(experiences) }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsFeaturedProjectsSection, {
        projects: unref(projects),
        categories: unref(projectCategories)
      }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsServicesSection, { services: unref(services) }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsEducationSection, {
        educations: unref(educations),
        certifications: unref(certifications),
        settings: unref(settings)
      }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsTestimonialsSection, {
        testimonials: unref(testimonials),
        settings: unref(settings)
      }, null, _parent));
      _push(ssrRenderComponent(_component_SectionsContactSection, {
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
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=pages-BQA1RPsV.mjs.map
