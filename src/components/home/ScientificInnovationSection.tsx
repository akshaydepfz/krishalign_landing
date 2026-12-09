import { MaterialIcon } from "@/components/MaterialIcon";

const innovations = [
  {
    icon: "eco",
    title: "KrishAlign Farming Method — IBF",
    description:
      "Integrated Balanced Farming methodology aligning soil biology, moisture stewardship, and crop nutrition.",
  },
  {
    icon: "biotech",
    title: "Biological Agricultural Innovation",
    description:
      "Science-backed microbial and botanical formulations supporting resilient plant development.",
  },
  {
    icon: "science",
    title: "Soil & Plant Diagnostics",
    description:
      "Precision laboratory testing via Nano Krishi Laboratories to replace guesswork with data.",
  },
  {
    icon: "flight",
    title: "AI-Powered Agricultural Drones",
    description:
      "Aerial crop health mapping and targeted micro-application systems reducing resource waste.",
  },
  {
    icon: "grain",
    title: "Precision Crop Nutrition",
    description:
      "Stage-specific nutrient delivery calibrated to crop physiology and local soil profiles.",
  },
  {
    icon: "menu_book",
    title: "Scientific Research",
    description:
      "Ongoing agronomic trials and international research collaboration while protecting proprietary IP.",
  },
] as const;

export function ScientificInnovationSection() {
  return (
    <section
      id="scientific-innovation"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Research & Development
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Scientific Innovation
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Evidence-led methodologies uniting biological systems, laboratory
            diagnostics, and autonomous precision.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {innovations.map((item) => (
            <div
              key={item.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <MaterialIcon name={item.icon} className="text-headline-md text-primary" />
              <h3 className="font-headline text-title-lg text-primary">{item.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}