import { u as useApiBase, a as useFetch } from "./useApi-D_lzBC4_.js";
import { computed, toValue } from "vue";
function useProjects(options = {}) {
  const baseURL = useApiBase();
  const query = computed(() => {
    const params = {
      per_page: options.perPage ?? 12,
      page: options.page?.value ?? 1
    };
    if (options.category?.value) {
      params.category = options.category.value;
    }
    const featuredVal = typeof options.featured === "boolean" ? options.featured : options.featured?.value;
    if (featuredVal !== void 0) {
      params.featured = featuredVal ? 1 : 0;
    }
    if (options.search?.value?.trim()) {
      params.search = options.search.value.trim();
    }
    if (options.sort?.value) {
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
      default: () => ({
        data: [],
        meta: {
          current_page: 1,
          last_page: 1,
          per_page: options.perPage ?? 12,
          total: 0,
          from: null,
          to: null
        }
      })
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
export {
  useProjectCategories as a,
  useProject as b,
  useProjects as u
};
//# sourceMappingURL=useProjects-Us2rM8tN.js.map
