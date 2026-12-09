export const routes = {
  home: "/",
  about: "/about",
  founder: "/founder",
  journey: "/journey",
  globalVision: "/global-vision",
  founderConnect: "/founder#connect",
  farmerJoin: "/farmer-solutions#join-krishalign",
  productsB2b: "/products#b2b-partnerships",
  innovationLabEnquiries: "/innovation#lab-enquiries",
  farmingEcosystem: "/farming-ecosystem",
  farmerSolutions: "/farmer-solutions",
  products: "/products",
  innovation: "/innovation",
  digitalEcosystem: "/digital-ecosystem",
} as const;

export type ActiveNavPage = "about" | "founder" | "journey" | "globalVision";

export const homeSections = {
  businessEcosystem: `${routes.home}#business-ecosystem`,
  scientificInnovation: `${routes.home}#scientific-innovation`,
  digitalEcosystem: `${routes.home}#digital-ecosystem`,
  foodNutrition: `${routes.home}#food-nutrition`,
  partnerships: `${routes.home}#partnerships`,
} as const;