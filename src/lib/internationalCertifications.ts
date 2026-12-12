export const credentialRegistry = [
  {
    issuingBody: "FSSAI",
    credential: "Food Safety Registration",
    status: "Applicable per SKU launch",
  },
  {
    issuingBody: "Vegetarian Society",
    credential: "Approved Product Pathway",
    status: "Pending product review",
  },
  {
    issuingBody: "The Vegan Society",
    credential: "Vegan Trademark Pathway",
    status: "Pending product review",
  },
] as const;

export const foodSafetyCredentials = [
  {
    eyebrow: "Regulatory",
    title: "FSSAI Food Licensing",
    description: "Displayed per product release.",
  },
  {
    eyebrow: "Special Dietary",
    title: "Substantiated Label Status",
    description: "Only when legally permitted.",
  },
] as const;