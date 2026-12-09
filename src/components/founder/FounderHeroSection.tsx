import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function FounderHeroSection() {
  return (
    <section className="bg-surface border-b border-outline-variant">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 px-page-margin-mobile lg:px-page-margin py-section-md lg:py-section-lg flex flex-col justify-center gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-0.5 bg-warning" />
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              LEADERSHIP & VISION
            </span>
          </div>
          <h1 className="font-headline text-display-xl-mobile lg:text-display-xl text-primary text-balance">
            Kundarapu Kartheek
          </h1>
          <p className="font-headline text-headline-sm text-on-surface">
            Founder & Chief Executive Officer, KrishAlign Private Limited
          </p>
          <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
            Building the future of agriculture through science, technology,
            sustainability and human nutrition.
          </p>
          <div className="pt-2">
            <Link
              href="#connect"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              <span>Connect With the Founder</span>
              <MaterialIcon name="arrow_forward" className="text-title-lg" />
            </Link>
          </div>
        </div>
        <div className="lg:col-span-6 bg-surface-container-low border-l border-outline-variant p-8 lg:p-12 flex flex-col justify-center items-center">
          <div className="w-full max-w-md">
            <RemoteImage
              src={images.founder}
              alt="Kundarapu Kartheek executive portrait placeholder"
              className="w-full h-[500px] object-cover rounded-md border border-outline-variant"
            />
            <p className="mt-3 font-label text-label-sm text-on-surface-variant text-center">
              Executive Portrait Placeholder — Replace with official photograph
              of Kundarapu Kartheek
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}