import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export const digitalApplications = [
  {
    id: "app-01",
    number: "01",
    eyebrow: "Application 01 · KrishAlign Farmer",
    title: "Everything Your Farm Needs. Connected.",
    description:
      "Multilingual mobile access to agricultural inputs, Nano Krishi soil reports, field advisor consultations, drone service requests, and harvest listing.",
    features: [
      "Crop & Input Catalogues",
      "Lab Report Viewer",
      "Advisor Chat & Visits",
      "Drone Service Booking",
    ],
    exploreLabel: "Explore Farmer App",
    exploreHref: routes.farmerAdvisorApps,
    image: images.farmerAdvisorHero,
    imageAlt: "KrishAlign Farmer mobile application concept",
  },
  {
    id: "app-02",
    number: "02",
    eyebrow: "Application 02 · KrishAlign Advisor",
    title: "Expert Knowledge. Closer to Every Farmer.",
    description:
      "Equips agronomists and field advisors with farmer crop histories, diagnostic summaries, seasonal guidance workflows, and verified product references.",
    features: [
      "Farmer Crop Histories",
      "Diagnostic Summaries",
      "Seasonal Guidance Workflows",
      "Verified Product References",
    ],
    exploreLabel: "Explore Advisor App",
    exploreHref: routes.farmerAdvisorAdvisorJoin,
    image: images.healthyCrops,
    imageAlt: "KrishAlign Advisor application concept",
  },
  {
    id: "app-03",
    number: "03",
    eyebrow: "Application 03 · Nano Krishi Laboratory Technician",
    title: "Scientific Diagnostics. Digitally Connected.",
    description:
      "Sample barcode tracking, structured soil, water, and leaf test entry, quality verification, and instant digital report delivery to farmers and advisors.",
    features: [
      "Sample Barcode Tracking",
      "Structured Test Entry",
      "Quality Verification",
      "Instant Digital Reports",
    ],
    exploreLabel: "Explore Technician App",
    exploreHref: routes.nanoKrishiTechnicianApp,
    image: images.nanoKrishiReport,
    imageAlt: "Nano Krishi laboratory technician application concept",
  },
  {
    id: "app-04",
    number: "04",
    eyebrow: "Application 04 · KrishAlign Fresh",
    title: "Closer to Farmers. Closer to Freshness.",
    description:
      "Discover farm-origin fresh produce, seasonal harvests, and transparent sourcing stories directly from participating growers.",
    features: [
      "Farm-Origin Produce",
      "Seasonal Harvests",
      "Transparent Sourcing Stories",
    ],
    exploreLabel: "Explore KrishAlign Fresh",
    exploreHref: routes.krishalignFresh,
    image: images.harvest,
    imageAlt: "KrishAlign Fresh food discovery application concept",
  },
  {
    id: "app-05",
    number: "05",
    eyebrow: "Application 05 · KrishAlign Wellness",
    title: "Nutrition That Understands Your Needs.",
    description:
      "Dietary food discovery supporting diabetes-related dietary awareness, cardiovascular nutrition, and digestive wellbeing without medical treatment claims.",
    features: [
      "Dietary Awareness Guidance",
      "Cardiovascular Nutrition",
      "Digestive Wellbeing Discovery",
    ],
    exploreLabel: "Explore KrishAlign Wellness",
    exploreHref: routes.krishalignWellness,
    image: images.foodNutrition,
    imageAlt: "KrishAlign Wellness nutrition application concept",
  },
  {
    id: "app-06",
    number: "06",
    eyebrow: "Application 06 · KrishAlign Delivery",
    title: "Connecting Products. Connecting People.",
    description:
      "Coordinates dispatch verification, cold-chain and rural agri-input delivery milestones, and proof-of-delivery for farmers and retailers.",
    features: [
      "Dispatch Verification",
      "Cold-Chain Milestones",
      "Proof-of-Delivery",
    ],
    exploreLabel: "Explore Delivery Services",
    exploreHref: routes.deliveryApp,
    image: images.reliableInputs,
    imageAlt: "KrishAlign Delivery services application concept",
  },
  {
    id: "app-07",
    number: "07",
    eyebrow: "Application 07 · KrishAlign Administration",
    title: "Connected Business. Intelligent Management.",
    description:
      "Executive visibility across regional demand, lab turnaround metrics, and distributor onboarding—presented with illustrative demo data only.",
    features: [
      "Regional Demand Visibility",
      "Lab Turnaround Metrics",
      "Distributor Onboarding",
    ],
    exploreLabel: "Explore Administration",
    exploreHref: routes.administrationApp,
    image: images.digitalAg,
    imageAlt: "KrishAlign enterprise administration dashboard concept",
    administration: true,
  },
] as const;