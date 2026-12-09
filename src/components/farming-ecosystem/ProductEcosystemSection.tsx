import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function ProductEcosystemSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <RemoteImage
            src={images.reliableInputs}
            alt="KrishAlign 3D agricultural product packaging showcase"
            width={720}
            height={380}
            className="w-full h-[380px] object-cover rounded-md border border-outline-variant"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Product Showcase
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Our Agricultural Product Ecosystem
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Featuring KrishAlign fertilizers, water-soluble fertilizers,
            micronutrients, biostimulants, biological products, insecticides,
            fungicides, and herbicides (clearly identified packaging concepts).
          </p>
          <div className="pt-2">
            <Link
              href={routes.products}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              Explore Agricultural Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}