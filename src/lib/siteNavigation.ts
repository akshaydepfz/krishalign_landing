import { routes } from "@/lib/routes";

export type NavLink = {
  label: string;
  href: string;
};

export type NavSection = {
  title: string;
  links: NavLink[];
};

/** Top bar on xl+ (ecosystem pages). */
export const desktopPrimaryNav: NavLink[] = [
  { label: "Home", href: routes.home },
  { label: "About Us", href: routes.about },
  { label: "Agriculture", href: routes.farmingEcosystem },
  { label: "Our Products", href: routes.products },
  { label: "Innovation", href: routes.innovation },
  { label: "Digital Ecosystem", href: routes.digitalEcosystem },
  { label: "Food & Nutrition", href: routes.freshWellnessNutrition },
  { label: "Global Impact", href: routes.globalVision },
];

/** Full site map for mobile menu and footer columns. */
export const mobileNavSections: NavSection[] = [
  {
    title: "Corporate",
    links: [
      { label: "Home", href: routes.home },
      { label: "About KrishAlign", href: routes.about },
      { label: "Founder & CEO", href: routes.founder },
      { label: "Our Journey", href: routes.journey },
      { label: "Global Vision", href: routes.globalVision },
      { label: "Careers", href: routes.careers },
      { label: "Contact Us", href: routes.contact },
    ],
  },
  {
    title: "Agriculture",
    links: [
      { label: "Integrated Farming Ecosystem", href: routes.farmingEcosystem },
      { label: "Farmer Solutions", href: routes.farmerSolutions },
      { label: "Precision Agriculture", href: routes.precisionAgriculture },
    ],
  },
  {
    title: "Products & Labs",
    links: [
      { label: "Agro Chem & Nutrition", href: routes.products },
      { label: "Nano Krishi Laboratories", href: routes.innovation },
      { label: "Nano Krishi Diagnostics", href: routes.nanoKrishiDiagnostics },
      { label: "Product Ecosystem", href: routes.productEcosystem },
      { label: "International Certifications", href: routes.internationalCertifications },
      { label: "Food Safety & Traceability", href: routes.foodSafetyTraceability },
    ],
  },
  {
    title: "Food & Nutrition",
    links: [
      { label: "Fresh, Wellness & Dietary", href: routes.freshWellnessNutrition },
      { label: "KrishAlign Fresh", href: routes.krishalignFresh },
      { label: "KrishAlign Wellness", href: routes.krishalignWellness },
      { label: "Vegetarian & Vegan", href: routes.vegetarianVeganProducts },
      { label: "Natural Fruit Sweeteners", href: routes.naturalFruitSweeteners },
      { label: "Food Innovation", href: routes.foodInnovation },
      { label: "Product Details", href: routes.productDetailsNutrition },
    ],
  },
  {
    title: "Digital Applications",
    links: [
      { label: "Seven Digital Applications", href: routes.digitalEcosystem },
      { label: "Farmer & Advisor Apps", href: routes.farmerAdvisorApps },
      { label: "Delivery & Administration", href: routes.deliveryAdminApps },
    ],
  },
  {
    title: "Global Impact",
    links: [
      { label: "Global Nutrition", href: routes.globalNutrition },
      { label: "Sustainability & Social Impact", href: routes.sustainabilitySocialImpact },
      { label: "International Markets", href: routes.internationalMarkets },
      { label: "Investors & Partnerships", href: routes.investorsPartnerships },
    ],
  },
];

export const footerNavSections: NavSection[] = mobileNavSections;

export function normalizePath(pathname: string) {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function isNavLinkActive(href: string, pathname: string) {
  const path = normalizePath(pathname);
  const [hrefPath, hash] = href.split("#");
  const normalizedHref = normalizePath(hrefPath || "/");
  if (hash) {
    return path === normalizedHref;
  }
  return path === normalizedHref;
}

/** Desktop underline for ecosystem header (section hubs). */
export function isDesktopPrimaryActive(
  href: string,
  activeNav: string | undefined,
  pathname: string,
) {
  if (isNavLinkActive(href, pathname)) return true;
  if (!activeNav) return false;
  const map: Record<string, string[]> = {
    agriculture: [routes.farmingEcosystem, routes.farmerSolutions, routes.precisionAgriculture],
    farmerSolutions: [routes.farmerSolutions],
    products: [routes.products, routes.productEcosystem, routes.productDetailsNutrition],
    innovation: [
      routes.innovation,
      routes.nanoKrishiDiagnostics,
      routes.internationalCertifications,
      routes.foodSafetyTraceability,
    ],
    digitalEcosystem: [
      routes.digitalEcosystem,
      routes.farmerAdvisorApps,
      routes.deliveryAdminApps,
      routes.precisionAgriculture,
    ],
    foodNutrition: [
      routes.freshWellnessNutrition,
      routes.krishalignFresh,
      routes.krishalignWellness,
      routes.vegetarianVeganProducts,
      routes.naturalFruitSweeteners,
      routes.foodInnovation,
    ],
    globalImpact: [
      routes.globalVision,
      routes.globalNutrition,
      routes.sustainabilitySocialImpact,
      routes.internationalMarkets,
      routes.investorsPartnerships,
      routes.careers,
      routes.contact,
    ],
  };
  const prefixes = map[activeNav];
  return prefixes?.includes(href) ?? false;
}