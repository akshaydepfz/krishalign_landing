export const diagnosticPillars = [
  {
    num: "01",
    title: "Soil Health Testing",
    description:
      "pH, electrical conductivity, organic carbon, and primary/secondary nutrient profiling.",
    badge: "Core Service",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "02",
    title: "Agricultural Water Testing",
    description:
      "Irrigation suitability, salinity, hardness, and dissolved ion balance checks.",
    badge: "Core Service",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "03",
    title: "Plant & Leaf Analysis",
    description:
      "Foliar tissue nutrient assessment to identify hidden deficiencies during active growth.",
    badge: "Core Service",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "04",
    title: "Crop Nutrition Assessment",
    description:
      "Stage-aligned nutrient interpretation supporting responsible fertilizer stewardship.",
    badge: "Advisory Linked",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm",
  },
  {
    num: "05",
    title: "Plant Disease Diagnostics",
    description:
      "Structured symptom and pathogen screening to guide timely crop protection.",
    badge: "Planned Capability",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm",
  },
  {
    num: "06",
    title: "Advanced Agricultural Diagnostics",
    description:
      "Research-backed molecular and portable diagnostic workflows under continuous validation.",
    badge: "R&D Pipeline",
    badgeClass:
      "inline-flex w-fit px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm",
  },
] as const;

export const diagnosticProducts = [
  {
    title: "Soil Sample Collection Kit",
    description:
      "Barcoded sterile collection pouches for accurate field-to-lab traceability.",
    stage: "Deployed",
  },
  {
    title: "Water Quality Field Pack",
    description:
      "Standardised sample vials for irrigation pH and salinity lab screening.",
    stage: "Deployed",
  },
  {
    title: "Leaf Tissue Sampling Envelope",
    description:
      "Breathable sample preservation envelopes for foliar nutrient diagnostics.",
    stage: "Deployed",
  },
  {
    title: "Portable Soil Colorimetric Kit",
    description:
      "Compact field screening kit for rapid primary macronutrient indicators.",
    stage: "Field Kit",
  },
  {
    title: "Digital Microscopy Field Station",
    description:
      "Portable optical imaging supporting plant clinic pest and spore checks.",
    stage: "Plant Clinic",
  },
  {
    title: "Rapid Lateral-Flow Plant Strips",
    description:
      "Point-of-care screening concept for common crop stress markers.",
    stage: "R&D Concept",
  },
  {
    title: "Portable LAMP-Based Molecular Unit",
    description:
      "High-level R&D concept for isothermal plant pathogen detection.",
    stage: "R&D Concept",
  },
  {
    title: "Handheld Spectral Soil Reader",
    description:
      "Non-destructive optical sensor concept syncing with Technician App.",
    stage: "R&D Concept",
  },
  {
    title: "Smart Greenhouse Sensor Node",
    description:
      "Continuous root-zone moisture and EC telemetry concept for polyhouses.",
    stage: "R&D Concept",
  },
] as const;

export const nanoKrishiAudiences = [
  {
    title: "Smallholder Farmers",
    description: "Accessible soil and crop insight for everyday field decisions.",
  },
  {
    title: "FPOs & Cooperatives",
    description: "Cluster testing programs and shared agronomic intelligence.",
  },
  {
    title: "Field Advisors",
    description: "Structured diagnostics supporting timely advisory guidance.",
  },
  {
    title: "Agri-Input Retailers",
    description: "Responsible input recommendations linked to laboratory results.",
  },
  {
    title: "Research Institutions",
    description: "Collaborative validation of diagnostic methods and field trials.",
  },
  {
    title: "Food & Export Buyers",
    description: "Quality and traceability context supporting sourcing confidence.",
  },
] as const;