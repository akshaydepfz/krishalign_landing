import { images } from "@/lib/images";

export const farmToFoodSteps = [
  {
    step: "01 · Raw Harvest",
    title: "Fresh Agricultural Ingredients",
    description:
      "Traceable grains, pulses, and botanicals from participating growers and orchard partners.",
  },
  {
    step: "02 · Value Addition",
    title: "Premium Finished Products",
    description:
      "Milling, sprouting, blending, and pack formats that extend shelf life without hiding origins.",
  },
  {
    step: "03 · Kitchen Table",
    title: "Beautiful Everyday Meals",
    description:
      "Retail-ready foods designed for transparent nutrition labelling and modern home cooking.",
  },
] as const;

export const valueAddedProducts = [
  {
    title: "Stone-Milled Millet Flours",
    description: "Single-grain cold-milled flours for rotis, porridge, and baking.",
    image: images.foodNutrition,
    imageAlt: "Stone-milled millet flour packs",
  },
  {
    title: "Sprouted Grain Mixes",
    description: "Activated grain blends for breakfast bowls and wholesome baking.",
    image: images.harvest,
    imageAlt: "Sprouted grain breakfast mixes",
  },
  {
    title: "Heritage Culinary Blends",
    description: "Regional grain-and-spice mixes with ingredient-forward labels.",
    image: images.foodNutrition,
    imageAlt: "Heritage culinary grain blends",
  },
  {
    title: "Botanical & Seed Packs",
    description: "Pantry-ready seeds and botanicals for everyday plant-forward meals.",
    image: images.cropNutrition,
    imageAlt: "Botanical and seed ingredient packs",
  },
] as const;