import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function PlantClinicSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Nano Krishi Plant Clinic
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            A Scientific Approach to Plant Health.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Local plant clinic hubs bring trained technicians, digital microscopy,
            and structured sample intake closer to farming communities—turning
            guesswork into clear scientific insight.
          </p>
          <p className="font-body text-body-sm text-on-surface-variant border-l-2 border-warning pl-4">
            All advanced molecular and LAMP-based concepts are presented at a high
            level without disclosing proprietary assay designs or internal
            protocols.
          </p>
        </div>
        <RemoteImage
          src={images.soilDegradation}
          alt="Nano Krishi plant clinic field diagnostics concept"
          width={720}
          height={400}
          className="lg:col-span-6 w-full h-[320px] lg:h-[400px] object-cover rounded-md border border-outline-variant"
        />
      </div>
    </section>
  );
}