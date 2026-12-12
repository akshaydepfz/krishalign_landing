import { diagnosticProducts } from "@/lib/nanoKrishiDiagnostics";

export function DiagnosticProductsSection() {
  return (
    <section
      id="diagnostic-products"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-3xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Diagnostic Product Portfolio
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary text-balance">
            Field Kits, Digital Readers & R&D Concepts
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Clearly distinguishing deployed laboratory workflows from prototype
            and R&D-stage portable diagnostic concepts.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {diagnosticProducts.map((product) => (
            <article
              key={product.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-3"
            >
              <span className="font-label text-label-sm uppercase tracking-widest text-warning">
                {product.stage}
              </span>
              <h3 className="font-headline text-title-md text-primary">
                {product.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant flex-1">
                {product.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}