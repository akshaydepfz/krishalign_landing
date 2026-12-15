import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

const crops = [
  "Tomato",
  "Chilli",
  "Pomegranate",
  "Mango",
  "Maize & Rice",
  "Pulses",
] as const;

export function CropDiscoverySection() {
  return (
    <section className="py-section-md bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6">
          <RemoteImage
            src={images.productsCropDiscovery}
            alt="Tomato, Chilli, Pomegranate, Mango, Maize, and Rice crops"
            width={720}
            height={320}
            className="w-full h-80 object-cover rounded-md border border-outline-variant"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Crop Discovery
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Products for Different Agricultural Needs
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Filter authorised solutions by Product Category, Crop (Tomato,
            Chilli, Pomegranate, Mango, Maize, Rice, Pulses), Formulation,
            Packaging Size, and Availability.
          </p>
          <div className="flex flex-wrap gap-2">
            {crops.map((crop) => (
              <span
                key={crop}
                className="px-3 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md"
              >
                {crop}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}