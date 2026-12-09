import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";

export function DigitalLabReportsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Demonstration Report Preview
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Scientific Information. Practical Decisions.
          </h2>
          <p className="font-body text-body-md text-on-surface-dark">
            Illustrative digital diagnostic report connecting Nano Krishi
            Laboratories directly to farmers and agricultural advisors
            (demonstration data only).
          </p>
          <div className="bg-surface-dark border border-outline/40 rounded-md p-6 flex flex-col gap-3">
            <div className="flex justify-between text-label-md font-label text-accent border-b border-outline/40 pb-2">
              <span>Sample ID: NKL-DEMO-042</span>
              <span>Status: Demo Report</span>
            </div>
            <div className="grid grid-cols-3 gap-3 text-body-sm">
              <div>
                <span className="block text-label-sm text-on-surface-dark">
                  Soil pH
                </span>
                <span className="font-headline text-title-md text-on-primary tabular-nums">
                  6.8
                </span>
              </div>
              <div>
                <span className="block text-label-sm text-on-surface-dark">
                  Organic Carbon
                </span>
                <span className="font-headline text-title-md text-secondary">
                  Balanced
                </span>
              </div>
              <div>
                <span className="block text-label-sm text-on-surface-dark">
                  Advisor Sync
                </span>
                <span className="font-headline text-title-md text-on-primary">
                  Connected
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:col-span-6">
          <RemoteImage
            src={images.nanoKrishiReport}
            alt="Digital agricultural diagnostic report on tablet"
            width={720}
            height={380}
            className="w-full h-[380px] object-cover rounded-md border border-outline/40"
          />
        </div>
      </div>
    </section>
  );
}