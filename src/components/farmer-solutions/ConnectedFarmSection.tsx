import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const appFeatures = [
  "Farm Profile & Crop Info",
  "Lab Report Access",
  "Advisor Communication",
  "Market Opportunities",
] as const;

export function ConnectedFarmSection() {
  return (
    <section className="py-section-md bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Connected Mobility
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Your Farm. Connected.
          </h2>
          <p className="font-body text-body-md text-on-surface-dark">
            Conceptual KrishAlign Farmer & Advisor mobile applications
            integrating farm profiles, lab reports, product discovery, advisor
            chat, and market updates.
          </p>
          <div className="grid grid-cols-2 gap-3 pt-2 font-body text-body-sm">
            {appFeatures.map((feature) => (
              <div
                key={feature}
                className="bg-surface-dark p-3.5 rounded-sm"
              >
                {feature}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-6">
          <RemoteImage
            src={images.accessTechnology}
            alt="Precision agricultural drone monitoring"
            width={720}
            height={360}
            className="w-full h-[360px] object-cover rounded-md border border-outline/40"
          />
        </div>
      </div>
    </section>
  );
}