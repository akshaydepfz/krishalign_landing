import { images } from "@/lib/images";

export const sustainabilityDimensions = [
  {
    id: "people",
    eyebrow: "People",
    title: "Stronger Farming Communities.",
    description:
      "Farmer advisory services, transparent market linkages, and rural livelihood programmes that respect local knowledge.",
    image: images.commitmentFarmers,
    imageAlt: "Farmers supported through KrishAlign community programmes",
  },
  {
    id: "planet",
    eyebrow: "Planet",
    title: "Protecting Natural Resources.",
    description:
      "Soil health diagnostics, responsible input use, and stewardship of water and biodiversity across the farming cycle.",
    image: images.healthyCrops,
    imageAlt: "Healthy crops and sustainable field practices",
  },
  {
    id: "prosperity",
    eyebrow: "Prosperity",
    title: "Creating Sustainable Opportunities.",
    description:
      "Value-added food pathways, digital tools, and partnerships that help growers and communities share in long-term growth.",
    image: images.impactFarmers,
    imageAlt: "Prosperous farming communities and market access",
  },
] as const;

export const strategicSdgs = [
  "Zero Hunger",
  "Good Health & Wellbeing",
  "Decent Work & Economic Growth",
  "Industry, Innovation & Infrastructure",
  "Responsible Consumption & Production",
  "Climate Action & Life on Land",
] as const;