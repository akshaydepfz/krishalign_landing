import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function StakeholderValueSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-surface border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Value for Farmers
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Supporting Farmers Beyond the Harvest.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            List harvest lots digitally and connect with KrishAlign Fresh and
            food-processing buyers based on transparent quality metrics—without
            guaranteed pricing claims.
          </p>
        </div>
        <div className="bg-primary text-on-primary rounded-DEFAULT overflow-hidden flex flex-col">
          <RemoteImage
            src={images.healthyCrops}
            alt="Advisor reviewing crop performance data"
            width={640}
            height={200}
            className="w-full h-48 object-cover"
          />
          <div className="p-8 flex flex-col gap-4 flex-1">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Value for Advisors
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-primary">
              Structured Tools for Field Impact.
            </h2>
            <p className="font-body text-body-md text-on-surface-dark">
              Manage grower portfolios, schedule Nano Krishi lab pickups, and track
              seasonal outcomes across every village cluster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}