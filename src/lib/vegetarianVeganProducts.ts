export const vegetarianVeganCollections = [
  {
    id: "vegetarian-collection",
    eyebrow: "Vegetarian Collection",
    title: "Traditional & Modern Vegetarian Staples",
    description:
      "Clearly labelled vegetarian grains, pulses, culinary mixes, and wholesome snacks—distinct from vegan-verified items.",
  },
  {
    id: "vegan-collection",
    eyebrow: "Vegan Collection",
    title: "100% Plant-Derived Food Choices",
    description:
      "Whole millets, unpolished legumes, fruit-based sweeteners, and botanical blends formulated without animal-derived ingredients.",
  },
] as const;

export type PlantBasedProductCategory = "vegetarian" | "vegan";

export const plantBasedProducts = [
  {
    title: "Whole Millet & Grain Flours",
    description: "Stone-milled single-grain flours.",
    category: "vegan" as const,
    status: "Pending review" as const,
  },
  {
    title: "Fruit-Based Sweetener Line",
    description: "Mango, date & fig sweeteners.",
    category: "vegan" as const,
    status: "Pending review" as const,
  },
  {
    title: "Heritage Culinary Mixes",
    description: "Traditional Indian grain & spice mixes.",
    category: "vegetarian" as const,
    status: "Pending review" as const,
  },
  {
    title: "Ancient Millets & Pulses",
    description: "Unpolished staples for everyday meals.",
    category: "vegetarian" as const,
    status: "Pending review" as const,
  },
  {
    title: "Botanical & Seed Blends",
    description: "Functional plant ingredients with clear labels.",
    category: "vegan" as const,
    status: "Pending review" as const,
  },
  {
    title: "Plant-Forward Snack Range",
    description: "Wholesome vegetarian snacking options.",
    category: "vegetarian" as const,
    status: "Pending review" as const,
  },
] as const;

export function plantBasedCategoryLabel(
  category: PlantBasedProductCategory,
): string {
  return category === "vegan" ? "Vegan-Suitable" : "Vegetarian";
}