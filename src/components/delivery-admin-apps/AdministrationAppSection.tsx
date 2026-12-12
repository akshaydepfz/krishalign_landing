import { administrationDemoMetrics } from "@/lib/deliveryAdmin";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function AdministrationAppSection() {
  return (
    <section
      id="administration-app"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <RemoteImage
          src={images.digitalAg}
          alt="KrishAlign enterprise administration dashboard concept"
          width={720}
          height={400}
          className="lg:col-span-6 w-full h-[300px] lg:h-[400px] object-cover rounded-md border border-outline-variant"
        />
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            KrishAlign Administration App
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Connected Business. Intelligent Management.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            A unified management layer supporting agricultural products, services,
            digital applications, food lines, order coordination, and customer
            support—shown with illustrative demo figures only.
          </p>
          <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant">
            Illustrative Enterprise Overview · Demo View Only
          </span>
          <ul className="grid grid-cols-2 gap-3 list-none p-0 m-0">
            {administrationDemoMetrics.map((metric) => (
              <li
                key={metric.label}
                className="bg-surface border border-outline-variant rounded-sm p-4 flex flex-col gap-1"
              >
                <span className="font-label text-label-sm text-on-surface-variant">
                  {metric.label}
                </span>
                <span className="font-headline text-title-md text-primary">
                  {metric.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}