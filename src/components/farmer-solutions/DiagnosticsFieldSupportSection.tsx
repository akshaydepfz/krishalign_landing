import Link from "next/link";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function DiagnosticsFieldSupportSection() {
  return (
    <section className="py-section-md bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6">
          <RemoteImage
            src={images.nanoKrishiReport}
            alt="Nano Krishi Laboratories digital test report preview"
            width={720}
            height={380}
            className="w-full h-[380px] object-cover rounded-md border border-outline-variant"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Diagnostics & Field Support
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Understand Your Farm Better.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Personal agricultural advisors conduct field visits, sample
            collection, crop observations, and recommendation reviews—backed by
            Nano Krishi Laboratories (service availability varies by region).
          </p>
          <div className="pt-2">
            <Link
              href={routes.innovation}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
            >
              Discover Nano Krishi Laboratories
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}