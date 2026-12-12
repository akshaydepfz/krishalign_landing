import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function FarmerAdvisorAppsHeroSection() {
  return (
    <section className="relative bg-surface-dark text-on-primary overflow-hidden">
      <RemoteImage
        src={images.accessTechnology}
        alt="KrishAlign Farmer and Advisor mobile applications in the field"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-surface-dark/85 lg:bg-gradient-to-r lg:from-surface-dark/95 lg:via-surface-dark/80 lg:to-surface-dark/45" />
      <div className="relative max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg min-h-[560px] flex items-center">
        <div className="max-w-3xl flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-accent" />
            <span className="font-label text-label-md uppercase tracking-widest text-tertiary-container">
              Technology for Every Farmer
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary text-balance">
            Better Guidance. Better Farming. Stronger Opportunities.
          </h1>
          <p className="font-body text-body-lg text-on-surface-dark max-w-prose">
            Two dedicated mobile applications—KrishAlign Farmer and KrishAlign
            Advisor—working together so every grower receives timely inputs,
            scientific soil insights, and human advisory support.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href={routes.farmerAdvisorFarmerJoin}
              className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
            >
              I Am a Farmer
            </Link>
            <Link
              href={routes.farmerAdvisorAdvisorJoin}
              className="px-6 py-3.5 rounded-sm border border-on-primary text-on-primary font-label text-label-lg hover:bg-on-primary hover:text-primary transition-colors duration-state-change"
            >
              I Am an Agricultural Advisor
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}