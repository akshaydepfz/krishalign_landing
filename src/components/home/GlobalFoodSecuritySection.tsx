import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function GlobalFoodSecuritySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Global Food Security
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              Feeding the Future. Nourishing the World.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              As the global population approaches 10 billion people,
              agriculture faces a dual imperative: increasing food production
              sustainably while resolving hidden hunger and micronutrient
              deficiencies.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5">
                <h3 className="font-headline text-title-md text-primary mb-1">
                  Hidden Hunger
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Addressing micronutrient gaps through soil-to-crop nutritional
                  quality.
                </p>
              </div>
              <div className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5">
                <h3 className="font-headline text-title-md text-primary mb-1">
                  Environmental Responsibility
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Protecting soil ecosystems, water tables, and biodiversity for
                  future generations.
                </p>
              </div>
            </div>
            <div>
              <Link
                href={routes.globalVision}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-primary text-primary font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
              >
                <span>Explore Our Global Vision</span>
                <MaterialIcon name="arrow_forward" className="text-title-lg" />
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 relative h-[420px]">
            <RemoteImage
              src={images.globalFoodSecurityHero}
              alt="Sustainable global agriculture landscape nourishing communities worldwide"
              fill
              className="object-cover rounded-md border border-outline-variant"
            />
          </div>
        </div>
      </div>
    </section>
  );
}