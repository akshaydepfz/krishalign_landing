export const productDetailsTemplate = {
  categoryEyebrow: "Plant-Derived",
  templateLabel: "Reusable Template View",
  name: "Stone-Milled Whole Millet Flour",
  description:
    "Single-ingredient unrefined millet flour designed for everyday rotis, porridges, and wholesome baking.",
  packSizes: "500g · 1kg · 5kg",
  availability: "Pilot Rollout / Enquiry",
  ingredients: "100% Whole Millet Grain (Stone-Milled)",
  allergenNote:
    "Produced in facilities handling gluten-containing grains and tree nuts—refer to pack label for batch-specific allergen advice.",
} as const;

export const nutritionTemplateRows = [
  { label: "Energy", value: "Per Pack Label" },
  { label: "Protein", value: "Per Pack Label" },
  { label: "Carbohydrates / Total Sugars", value: "Per Pack Label" },
  { label: "Dietary Fibre", value: "Per Pack Label" },
  { label: "Fat & Sodium", value: "Per Pack Label" },
  { label: "Vitamins & Minerals", value: "Per Pack Label" },
] as const;

export const productCulinaryUses = [
  {
    title: "Warm Flatbreads",
    description: "Soft rotis and everyday flatbreads from freshly milled flour.",
  },
  {
    title: "Morning Porridge",
    description: "High-fibre breakfast porridges for family routines.",
  },
  {
    title: "Wholesome Baking",
    description: "Nutty millet flavour in breads, muffins, and snack bakes.",
  },
  {
    title: "Everyday Batters",
    description: "Fermented batters and griddle favourites with millet texture.",
  },
] as const;
