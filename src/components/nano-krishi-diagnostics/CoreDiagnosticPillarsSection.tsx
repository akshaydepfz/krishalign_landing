import { diagnosticPillars } from "@/lib/nanoKrishiDiagnostics";

export function CoreDiagnosticPillarsSection() {
  return (
    <section
      id="diagnostic-services"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Laboratory Services
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Six Core Diagnostic Pillars
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {diagnosticPillars.map((pillar) => (
            <article
              key={pillar.num}
              className="bg-surface-container-low border border-outline-variant rounded-DEFAULT p-6 flex flex-col justify-between gap-4"
            >
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-md text-warning">{pillar.num}</span>
                <h3 className="font-headline text-title-md text-primary">{pillar.title}</h3>
                <p className="font-body text-body-sm text-on-surface-variant">
                  {pillar.description}
                </p>
              </div>
              <span className={pillar.badgeClass}>{pillar.badge}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}