export const careerValues = [
  {
    eyebrow: "Purpose",
    description: "Contribute to meaningful agricultural and food innovation.",
  },
  {
    eyebrow: "Innovation",
    description: "Explore science, technology and new possibilities.",
  },
  {
    eyebrow: "Growth",
    description: "Develop professional knowledge and capabilities.",
  },
  {
    eyebrow: "Impact",
    description: "Work towards opportunities benefitting farmers and consumers.",
  },
] as const;

export const careerDepartments = [
  "Agricultural Advisory & Field Operations",
  "Agricultural Products & Sales",
  "Nano Krishi Laboratories",
  "Biotechnology & Scientific Innovation",
  "AI, Software & Digital Technology",
  "Agricultural Drone Technology",
  "Food Technology & Product Development",
  "Food Safety & Quality Assurance",
  "Nutrition & Food Information",
  "Supply Chain & Operations",
  "Marketing & Business Development",
  "Corporate Administration",
] as const;

export const careerPathways = [
  {
    id: "field-agronomy",
    eyebrow: "Field & Agronomy",
    title: "Where Knowledge Meets the Farm.",
    cta: "Explore Agricultural Opportunities",
    departmentIndexes: [0, 1, 9] as const,
  },
  {
    id: "science-tech",
    eyebrow: "Science & Tech",
    title: "Build What Agriculture Needs Next.",
    cta: "Explore Science & Technology Careers",
    departmentIndexes: [2, 3, 4, 5] as const,
  },
  {
    id: "food-nutrition",
    eyebrow: "Food & Nutrition",
    title: "Shape the Future of Food.",
    cta: "Explore Food Technology Careers",
    departmentIndexes: [6, 7, 8, 10] as const,
  },
] as const;

export const departmentsDisclaimer =
  "Listing a department reflects KrishAlign's multidisciplinary scope; check Current Openings below for active vacancies.";

export const earlyCareersCopy =
  "Register general internship interest across seven disciplines; active cohorts are announced as openings arise.";