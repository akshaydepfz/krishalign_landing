import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const capabilities = [
  {
    icon: "visibility",
    title: "Intelligent Crop Monitoring",
    description:
      "Field-wide sensing concepts to help advisors see patterns across large growing areas.",
  },
  {
    icon: "spa",
    title: "Plant Health Assessment",
    description:
      "Supporting early review of canopy vigor and plant performance indicators.",
  },
  {
    icon: "warning",
    title: "Stress Identification Support",
    description:
      "Highlighting zones that may benefit from closer agronomic attention.",
  },
  {
    icon: "map",
    title: "Digital Farm Mapping",
    description:
      "Linking aerial insights with farm boundaries and advisory workflows.",
  },
] as const;

export function FlyingCropDoctorSection() {
  return (
    <section
      id="flying-crop-doctor"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 flex flex-col gap-5">
          <span className="inline-flex w-fit px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-label-sm">
            Technology Under Development
          </span>
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Conceptual Detection
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Meet the Flying Crop Doctor.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose">
            Conceptual autonomous aerial platform designed to assist advisors
            and growers with timely, field-wide crop intelligence.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {capabilities.map((item) => (
              <div
                key={item.title}
                className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
              >
                <MaterialIcon
                  name={item.icon}
                  className="text-headline-sm text-primary"
                />
                <h3 className="font-headline text-title-md text-primary">
                  {item.title}
                </h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-7">
          <RemoteImage
            src={images.digitalAg}
            alt="Conceptual precision agriculture and digital farm monitoring interface"
            width={840}
            height={480}
            className="w-full h-[320px] sm:h-[420px] lg:h-[480px] object-cover rounded-md border border-outline-variant"
          />
        </div>
      </div>
    </section>
  );
}