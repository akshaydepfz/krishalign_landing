import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function CorporateIntroSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Corporate Introduction
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              From Soil Health to Human Health.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              KrishAlign Private Limited operates at the intersection of
              agricultural science, biotechnology, artificial intelligence, and
              human nutrition. We view soil vitality, crop resilience, and
              dietary wellbeing as one continuous biological system.
            </p>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Rather than treating farming inputs, diagnostics, digital tools,
              and food processing as disconnected industries, KrishAlign
              integrates them into an accountable, science-led corporate
              ecosystem designed for global food security.
            </p>
            <div className="pt-2">
              <Link
                href={routes.about}
                className="inline-flex items-center gap-2 font-label text-label-lg text-primary hover:text-warning transition-colors duration-state-change"
              >
                <span>Read Our Corporate Story</span>
                <MaterialIcon name="arrow_forward" className="text-title-lg" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-6 items-stretch">
            <div className="sm:col-span-7 relative h-80 lg:h-96">
              <RemoteImage
                src={images.corporateIntroSoilLab}
                alt="KrishAlign soil and plant diagnostic research laboratory"
                fill
                className="object-cover rounded-md border border-outline-variant"
              />
            </div>
            <div className="sm:col-span-5 flex flex-col gap-6">
              <div className="relative h-44 w-full">
                <RemoteImage
                  src={images.corporateIntroHarvest}
                  alt="Fresh nutrient-dense agricultural harvest"
                  fill
                  className="object-cover rounded-md border border-outline-variant"
                />
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-md p-6 flex-1 flex flex-col justify-center gap-2">
                <span className="font-headline text-headline-sm text-primary">
                  Interconnected Impact
                </span>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Linking laboratory soil diagnostics directly with farmer
                  productivity and transparent consumer nutrition.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}