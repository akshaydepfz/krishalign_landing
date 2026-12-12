import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const supportPillars = [
  {
    eyebrow: "Expert Advisory",
    icon: "support_agent",
    title: "Technology Supported by Human Expertise.",
    description:
      "Advisors review field photos, crop stages, and local weather to provide timely, practical guidance.",
  },
  {
    eyebrow: "Nano Krishi Connectivity",
    icon: "science",
    title: "Understand Your Soil. Understand Your Crops.",
    description:
      "Book soil and leaf tests from the Farmer app and receive clear, easy-to-read digital diagnostic reports.",
  },
  {
    eyebrow: "AI Drones & Smart Farming",
    icon: "flight",
    title: "A Smarter View of Agriculture.",
    description:
      "Request precision aerial scouting and targeted spraying services without needing to own hardware.",
  },
] as const;

export function AdvisorySupportSection() {
  return (
    <section
      id="advisory-support"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <RemoteImage
          src={images.farmerAdvisorHero}
          alt="Agricultural advisor supporting farmer with mobile diagnostics"
          width={1280}
          height={360}
          className="w-full h-[220px] sm:h-[300px] object-cover rounded-md border border-outline-variant"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {supportPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {pillar.eyebrow}
              </span>
              <MaterialIcon name={pillar.icon} className="text-headline-md text-primary" />
              <h3 className="font-headline text-title-md text-primary">{pillar.title}</h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}