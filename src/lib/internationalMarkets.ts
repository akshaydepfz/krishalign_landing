export type MarketStatusCategory =
  | "established"
  | "under-development"
  | "future";

export const marketStatusLabels: Record<MarketStatusCategory, string> = {
  established: "Established Operations",
  "under-development": "Markets Under Development",
  future: "Future Opportunities",
};

export const internationalMarkets = [
  {
    region: "India",
    status: "established" as const,
    statusDetail: "Established Operations",
    description:
      "Company foundation, agricultural operations, and core product portfolio.",
  },
  {
    region: "United Kingdom",
    status: "under-development" as const,
    statusDetail: "Under Development",
    description:
      "Prospective food retail, research, and international collaboration.",
  },
  {
    region: "Europe",
    status: "under-development" as const,
    statusDetail: "Under Development",
    description:
      "Prospective agrifood innovation networks and specialty food channels.",
  },
  {
    region: "Other International Markets",
    status: "future" as const,
    statusDetail: "Future Opportunities",
    description:
      "Long-term global trade, licensing, and distribution possibilities.",
  },
] as const;

export const indiaFoundationPillars = [
  {
    title: "Agriculture",
    description: "Deep roots in regional farming ecosystems.",
  },
  {
    title: "Scientific Innovation",
    description: "Applied soil, crop, and nutrition research.",
  },
  {
    title: "Food Production",
    description: "Transforming regional harvests for modern tables.",
  },
  {
    title: "Entrepreneurship",
    description: "Empowering growers and rural enterprises.",
  },
] as const;