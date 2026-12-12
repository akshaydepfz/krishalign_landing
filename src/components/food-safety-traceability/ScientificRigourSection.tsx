import Link from "next/link";
import { scientificRigourPractices } from "@/lib/foodSafetyTraceability";
import { routes } from "@/lib/routes";

export function ScientificRigourSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Scientific Rigour
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Quality Informed by Science.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Current batch checks cover moisture, visual grading, and pack
            integrity, while expanded Nano Krishi laboratory protocols are in
            development.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {scientificRigourPractices.map((item, index) => (
            <article
              key={item.eyebrow}
              className={
                index === 0
                  ? "bg-surface border border-outline-variant rounded-DEFAULT p-6 flex flex-col gap-3"
                  : "bg-primary text-on-primary rounded-DEFAULT p-6 flex flex-col gap-3"
              }
            >
              <span
                className={
                  index === 0
                    ? "font-label text-label-sm uppercase tracking-widest text-warning"
                    : "font-label text-label-sm uppercase tracking-widest text-accent"
                }
              >
                {item.eyebrow}
              </span>
              <p
                className={
                  index === 0
                    ? "font-body text-body-md text-on-surface-variant"
                    : "font-body text-body-md text-on-surface-dark"
                }
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
        <p className="font-body text-body-sm text-on-surface-variant">
          <Link
            href={routes.nanoKrishiDiagnostics}
            className="text-primary underline underline-offset-4 hover:text-secondary transition-colors"
          >
            Nano Krishi Laboratories & Diagnostics
          </Link>
          {" "}
          support expanded residue and nutrient profiling as programmes mature.
        </p>
      </div>
    </section>
  );
}