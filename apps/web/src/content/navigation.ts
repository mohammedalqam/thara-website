export const specimenNavigation = [
  { href: "#type", label: "الخط" },
  { href: "#palette", label: "اللون والشبكة" },
  { href: "#actions", label: "الفعل" },
  { href: "#forms", label: "الحقول" },
  { href: "#layers", label: "الطبقات والحالات" },
  { href: "#catalog", label: "عقود المحتوى" },
] as const;

/** Planning manifest only. No production redirects or routes are implemented here. */
export const plannedRoutes = [
  { key: "home", path: "/", status: "future", legacy: ["/index.html"] },
  {
    key: "collection",
    path: "/villas",
    status: "proposed",
    legacy: ["/villas.html"],
  },
  {
    key: "featured",
    path: null,
    status: "needs-approved-slug-and-id",
    legacy: [],
  },
  {
    key: "reef",
    path: null,
    status: "needs-approved-slug-and-id",
    legacy: ["/villas/al-reef/"],
  },
  {
    key: "anaqa",
    path: null,
    status: "needs-approved-slug-and-id",
    legacy: ["/villas/al-anaqa/"],
  },
  {
    key: "hudoo",
    path: null,
    status: "needs-approved-slug-and-id",
    legacy: ["/villas/al-hudoo/"],
  },
  { key: "owners", path: "/owners", status: "proposed", legacy: [] },
  {
    key: "about",
    path: null,
    status: "optional-needs-content",
    legacy: ["/about.html"],
  },
  {
    key: "contact",
    path: "/contact",
    status: "proposed",
    legacy: ["/contact.html"],
  },
  {
    key: "faq",
    path: null,
    status: "optional-needs-content",
    legacy: ["/faq.html"],
  },
  {
    key: "privacy",
    path: "/privacy",
    status: "proposed",
    legacy: ["/privacy.html"],
  },
  { key: "terms", path: "/terms", status: "proposed", legacy: ["/terms.html"] },
  { key: "booking-policy", path: null, status: "needs-BK", legacy: [] },
  {
    key: "booking-status",
    path: null,
    status: "needs-security-gate",
    legacy: [],
  },
] as const;
