import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function DifferentiationSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6">
            <RemoteImage
              src={images.drones}
              alt="Precision agricultural drone technology over green crops"
              className="w-full h-[400px] object-cover rounded-md border border-outline-variant"
            />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Corporate Differentiation
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
              More Than an Agricultural Company.
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant text-pretty">
              KrishAlign is not an input trader or a conventional grocery
              brand. We integrate six disciplines—agricultural science,
              traditional ecological knowledge, digital technology,
              biotechnology, food processing, and human nutrition—under one
              cohesive corporate strategy.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}