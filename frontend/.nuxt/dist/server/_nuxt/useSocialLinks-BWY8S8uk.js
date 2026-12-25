import { defineComponent, computed, createVNode, resolveDynamicComponent, unref, mergeProps, useSSRContext, ref } from "vue";
import { ssrRenderVNode } from "vue/server-renderer";
import { Zap, Wrench, Webhook, Users, Twitter, Trophy, Ticket, Terminal, Sparkles, ShieldCheck, Server, Plug, Palette, Newspaper, Network, Mail, Linkedin, LayoutTemplate, Layers, GraduationCap, Globe, Github, GitBranch, Gauge, FileCode, ExternalLink, Database, Cpu, Container, Code2, Briefcase, Braces, Award, Atom } from "lucide-vue-next";
import { defineStore } from "pinia";
import { u as useApiBase, a as useFetch } from "./useApi-D_lzBC4_.js";
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "IconRenderer",
  __ssrInlineRender: true,
  props: {
    name: { default: "code-2" },
    size: { default: 20 },
    strokeWidth: { default: 1.75 }
  },
  setup(__props) {
    const props = __props;
    const iconMap = {
      "atom": Atom,
      "award": Award,
      "braces": Braces,
      "briefcase": Briefcase,
      "code": Code2,
      "code-2": Code2,
      "container": Container,
      "cpu": Cpu,
      "database": Database,
      "external-link": ExternalLink,
      "file-code": FileCode,
      "gauge": Gauge,
      "git-branch": GitBranch,
      "github": Github,
      "globe": Globe,
      "graduation-cap": GraduationCap,
      "layers": Layers,
      "layout-template": LayoutTemplate,
      "linkedin": Linkedin,
      "mail": Mail,
      "email": Mail,
      "network": Network,
      "newspaper": Newspaper,
      "palette": Palette,
      "plug": Plug,
      "server": Server,
      "shield-check": ShieldCheck,
      "sparkles": Sparkles,
      "terminal": Terminal,
      "ticket": Ticket,
      "trophy": Trophy,
      "twitter": Twitter,
      "x": Twitter,
      "users": Users,
      "webhook": Webhook,
      "wrench": Wrench,
      "zap": Zap
    };
    const resolvedIcon = computed(() => {
      const key = (props.name || "").toLowerCase().trim();
      return iconMap[key] || Code2;
    });
    return (_ctx, _push, _parent, _attrs) => {
      ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(resolvedIcon)), mergeProps({
        size: __props.size,
        "stroke-width": __props.strokeWidth,
        "aria-hidden": "true"
      }, _attrs), null), _parent);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ui/IconRenderer.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
const useUiStore = defineStore("ui", () => {
  const mobileMenuOpen = ref(false);
  const activeSection = ref("home");
  function toggleMobileMenu() {
    mobileMenuOpen.value = !mobileMenuOpen.value;
  }
  function closeMobileMenu() {
    mobileMenuOpen.value = false;
  }
  function setActiveSection(section) {
    activeSection.value = section;
  }
  return {
    mobileMenuOpen,
    activeSection,
    toggleMobileMenu,
    closeMobileMenu,
    setActiveSection
  };
});
function useProfile() {
  const baseURL = useApiBase();
  return useFetch(
    "/profile",
    {
      key: "portfolio:profile",
      baseURL,
      default: () => ({ data: null })
    },
    "$TgZxf9aX0H"
    /* nuxt-injected */
  );
}
function useSiteSettings() {
  const baseURL = useApiBase();
  return useFetch(
    "/site-settings",
    {
      key: "portfolio:site-settings",
      baseURL,
      default: () => ({ data: null })
    },
    "$CPJ91aiGV5"
    /* nuxt-injected */
  );
}
function useSocialLinks() {
  const baseURL = useApiBase();
  return useFetch(
    "/social-links",
    {
      key: "portfolio:social-links",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$fBk0zSs6ZP"
    /* nuxt-injected */
  );
}
export {
  _sfc_main as _,
  useProfile as a,
  useSiteSettings as b,
  useSocialLinks as c,
  useUiStore as u
};
//# sourceMappingURL=useSocialLinks-BWY8S8uk.js.map
