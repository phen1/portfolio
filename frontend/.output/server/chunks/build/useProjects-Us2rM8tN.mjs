import { b as useApiBase, c as useFetch } from './useApi-D_lzBC4_.mjs';
import { computed, toValue } from 'vue';

function useProjects(options = {}) {
  const baseURL = useApiBase();
  const query = computed(() => {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const params = {
      per_page: (_a = options.perPage) != null ? _a : 12,
      page: (_c = (_b = options.page) == null ? void 0 : _b.value) != null ? _c : 1
    };
    if ((_d = options.category) == null ? void 0 : _d.value) {
      params.category = options.category.value;
    }
    const featuredVal = typeof options.featured === "boolean" ? options.featured : (_e = options.featured) == null ? void 0 : _e.value;
    if (featuredVal !== void 0) {
      params.featured = featuredVal ? 1 : 0;
    }
    if ((_g = (_f = options.search) == null ? void 0 : _f.value) == null ? void 0 : _g.trim()) {
      params.search = options.search.value.trim();
    }
    if ((_h = options.sort) == null ? void 0 : _h.value) {
      params.sort = options.sort.value;
    }
    return params;
  });
  return useFetch(
    "/projects",
    {
      key: computed(() => `portfolio:projects:${JSON.stringify(query.value)}`),
      baseURL,
      query,
      default: () => {
        var _a;
        return {
          data: [],
          meta: {
            current_page: 1,
            last_page: 1,
            per_page: (_a = options.perPage) != null ? _a : 12,
            total: 0,
            from: null,
            to: null
          }
        };
      }
    },
    "$kMdCpjhl0Y"
    /* nuxt-injected */
  );
}
function useProject(slug) {
  const baseURL = useApiBase();
  const resolvedSlug = computed(() => toValue(slug));
  return useFetch(
    () => `/projects/${encodeURIComponent(resolvedSlug.value)}`,
    {
      key: computed(() => `portfolio:project:${resolvedSlug.value}`),
      baseURL,
      default: () => ({ data: null })
    },
    "$SrVhijvs7v"
    /* nuxt-injected */
  );
}
function useProjectCategories() {
  const baseURL = useApiBase();
  return useFetch(
    "/project-categories",
    {
      key: "portfolio:project-categories",
      baseURL,
      default: () => ({ data: [], meta: { total: 0 } })
    },
    "$SD1RyG2-oF"
    /* nuxt-injected */
  );
}

export { useProjectCategories as a, useProject as b, useProjects as u };
//# sourceMappingURL=useProjects-Us2rM8tN.mjs.map
