// The "Services" and "Service Details" pages are built with Vue 3
const { createApp } = Vue;

// Static services + services added by students (Firestore or localStorage)
async function loadAllServices() {
  const added = await DB.list("services");
  return SERVICES.concat(added);
}

if (document.getElementById("servicesApp")) {
  createApp({
    data() {
      return {
        services: [],
        loading: true,
        query: "",
        category: getQueryParam("category") || "all"
      };
    },
    computed: {
      filtered() {
        const q = this.query.trim().toLowerCase();
        return this.services.filter((s) => {
          const matchesCategory = this.category === "all" || s.categoryId === this.category;
          const matchesQuery =
            s.title.toLowerCase().includes(q) ||
            s.shortDesc.toLowerCase().includes(q) ||
            s.providerName.toLowerCase().includes(q) ||
            s.categoryName.toLowerCase().includes(q);
          return matchesCategory && matchesQuery;
        });
      }
    },
    async mounted() {
      this.services = await loadAllServices();
      this.loading = false;
    }
  }).mount("#servicesApp");
}

if (document.getElementById("detailsApp")) {
  createApp({
    data() {
      return { service: null, loading: true };
    },
    computed: {
      requestUrl() {
        return "request-service.html?service=" + encodeURIComponent(this.service.title);
      }
    },
    async mounted() {
      const all = await loadAllServices();
      const idParam = getQueryParam("id");
      this.service = idParam === null ? all[0] : all.find((s) => String(s.id) === idParam) || null;
      this.loading = false;
    }
  }).mount("#detailsApp");
}
