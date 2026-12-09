import Link from "next/link";
import { MaterialIcon } from "@/components/MaterialIcon";
import { RemoteImage } from "@/components/RemoteImage";
import { images } from "@/lib/images";
import { routes } from "@/lib/routes";

export function FounderSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="relative h-[480px] w-full">
                <RemoteImage
                  src={images.founder}
                  alt="Kundarapu Kartheek, Founder and CEO of KrishAlign Private Limited"
                  fill
                  className="object-cover rounded-md border border-outline-variant"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-label-sm text-on-surface-variant font-label">
                <span>
                  Portrait Placeholder — Replace with official executive
                  photograph
                </span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 flex flex-col gap-6">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              Executive Leadership
            </span>
            <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
              Kundarapu Kartheek
            </h2>
            <p className="font-headline text-title-lg text-on-surface-variant">
              Founder & Chief Executive Officer, KrishAlign Private Limited
            </p>
            <blockquote className="border-l-2 border-accent pl-6 py-2 font-headline text-headline-sm text-primary text-pretty">
              &ldquo;Our ambition is not simply to produce more food, but to
              build agricultural systems that nourish people, empower farmers and
              protect the resources that future generations depend on.&rdquo;
            </blockquote>
            <p className="font-body text-body-md text-on-surface-variant max-w-prose">
              Combining deep roots in Indian agriculture with postgraduate
              research in Agriculture for Sustainable Development from the
              University of Greenwich, United Kingdom, Kundarapu Kartheek leads
              KrishAlign&apos;s mission to unite science, technology, and human
              nutrition.
            </p>
            <div>
              <Link
                href={routes.founder}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
              >
                <span>Read Founder Profile</span>
                <MaterialIcon name="arrow_forward" className="text-title-lg" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}