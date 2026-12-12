export const contactHeroCopy = {
  eyebrow: "Let's Connect.",
  title: "Great Possibilities Begin With a Conversation.",
  description:
    "Connect with KrishAlign to explore agricultural services, food products, business opportunities and strategic collaborations.",
} as const;

export const contactHeroHighlights = [
  {
    icon: "agriculture",
    label: "Farmer Services",
    detail: "Advisory, diagnostics, and field programs.",
  },
  {
    icon: "science",
    label: "Science & Labs",
    detail: "Nano Krishi and biotechnology enquiries.",
  },
  {
    icon: "nutrition",
    label: "Food & Nutrition",
    detail: "Fresh, wellness, and specialty portfolios.",
  },
  {
    icon: "public",
    label: "Global Business",
    detail: "Distribution, exports, and partnerships.",
  },
] as const;

export const enquiryPathways = [
  { id: "farmer", number: "01", label: "I Am a Farmer" },
  { id: "ag-products", number: "02", label: "Agricultural Products" },
  { id: "nano-krishi", number: "03", label: "Nano Krishi Laboratories" },
  { id: "fresh-wellness", number: "04", label: "Fresh & Wellness" },
  { id: "wholesale", number: "05", label: "Wholesale & Distribution" },
  { id: "international", number: "06", label: "International Business" },
  { id: "digital", number: "07", label: "Digital Technology & Applications" },
  { id: "investment", number: "08", label: "Investment & Partnerships" },
] as const;

export type EnquiryPathwayId = (typeof enquiryPathways)[number]["id"];

export const enquiryFormCopy = {
  eyebrow: "Business Enquiry",
  title: "Share Your Request With Our Team.",
  subtitle:
    "Select a pathway above or choose a category below. All submissions are reviewed through KrishAlign corporate channels.",
  submitLabel: "Submit Enquiry",
  consent:
    "I agree to KrishAlign's privacy policy and consent to business enquiry contact.",
} as const;

export const directChannels = [
  {
    eyebrow: "Executive Office",
    title: "Founder & Strategic Leadership",
    description: "Research, investment, and high-level partnership conversations.",
    hrefKey: "founderConnect" as const,
    cta: "Connect With the Founder",
  },
  {
    eyebrow: "Investors",
    title: "Corporate & Investment Access",
    description: "Confidential documentation shared through private channels.",
    hrefKey: "investorAccess" as const,
    cta: "Request Investor Information",
  },
  {
    eyebrow: "Growers",
    title: "Farmer Registration",
    description: "Field programmes, advisory services, and diagnostic support.",
    hrefKey: "farmerJoin" as const,
    cta: "Register Farmer Interest",
  },
  {
    eyebrow: "Talent",
    title: "Careers & Early Opportunities",
    description: "Departments, pathways, and internship interest across disciplines.",
    hrefKey: "careers" as const,
    cta: "Explore Careers",
  },
] as const;

export const enquiryDisclaimer =
  "KrishAlign reviews all enquiries in good faith. Submission does not create a partnership, supply agreement, or employment offer.";