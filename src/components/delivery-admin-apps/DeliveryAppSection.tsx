import {
  deliveryExperiencePillars,
  deliveryProductLines,
} from "@/lib/deliveryAdmin";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function DeliveryAppSection() {
  return (
    <section
      id="delivery-app"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              KrishAlign Delivery App
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Delivering More Than Products.
            </h2>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Connected delivery visibility across agricultural inputs, fresh
              produce, and Wellness foods.
            </p>
          </div>
          <RemoteImage
            src={images.accessTechnology}
            alt="KrishAlign delivery coordination concept"
            width={720}
            height={360}
            className="lg:col-span-6 w-full h-[280px] lg:h-[360px] object-cover rounded-md border border-outline-variant"
          />
        </div>
        <div className="flex flex-col gap-6">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Four Product Divisions
          </span>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {deliveryProductLines.map((line) => (
              <li
                key={line.title}
                className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
              >
                <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                  {line.label}
                </span>
                <h3 className="font-headline text-title-md text-primary">{line.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {line.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="flex flex-col gap-6">
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            One Connected Delivery Experience.
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 list-none p-0 m-0">
            {deliveryExperiencePillars.map((pillar) => (
              <li
                key={pillar.title}
                className="bg-primary text-on-primary rounded-DEFAULT p-5 flex flex-col gap-2"
              >
                <h3 className="font-headline text-title-md text-on-primary">{pillar.title}</h3>
                <p className="font-body text-body-sm text-on-surface-dark">
                  {pillar.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}