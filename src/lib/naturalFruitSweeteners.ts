export const fruitSweetenerKeys = ["date", "mango", "fig", "apple"] as const;

export type FruitSweetenerKey = (typeof fruitSweetenerKeys)[number];

export const fruitSweeteners: Record<
  FruitSweetenerKey,
  {
    title: string;
    description: string;
    ingredients: string;
  }
> = {
  date: {
    title: "Date-Derived Fruit Sweetener",
    description:
      "Rich, caramel-toned fruit granules crafted from whole dates for warm beverages, breakfast bowls, and traditional desserts.",
    ingredients: "100% Dehydrated Date Fruit",
  },
  mango: {
    title: "Mango-Derived Fruit Sweetener",
    description:
      "Bright tropical fruit sweetness suited for smoothies, dairy-free desserts, and bakery glazes.",
    ingredients: "100% Dehydrated Mango Fruit",
  },
  fig: {
    title: "Fig-Derived Fruit Sweetener",
    description:
      "Delicate, honey-like fruit notes ideal for artisan baking, oat bowls, and herbal infusions.",
    ingredients: "100% Dehydrated Fig Fruit",
  },
  apple: {
    title: "Apple-Derived Fruit Sweetener",
    description:
      "Clean, neutral orchard sweetness for everyday tea, coffee, and family cooking.",
    ingredients: "100% Dehydrated Apple Fruit",
  },
};

export const culinaryApplications = [
  {
    title: "Tea & Coffee",
    description: "Warm fruit notes for daily brews.",
  },
  {
    title: "Smoothies & Beverages",
    description: "Easy-blending seasonal shakes.",
  },
  {
    title: "Breakfast & Cereals",
    description: "Topping for oats & millet bowls.",
  },
  {
    title: "Desserts",
    description: "Traditional & modern sweets.",
  },
  {
    title: "Baking",
    description: "Golden colour for grain loaves.",
  },
  {
    title: "Everyday Cooking",
    description: "Glazes, chutneys & sauces.",
  },
] as const;