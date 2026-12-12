import { vegetarianVeganCollections } from "@/lib/vegetarianVeganProducts";

export function TwoCollectionsSection() {
  return (
    <section
      id="two-collections"
      className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-6">
        {vegetarianVeganCollections.map((collection, index) => (
          <article
            key={collection.id}
            id={collection.id}
            className={
              index === 0
                ? "bg-surface border border-outline-variant rounded-DEFAULT p-8 flex flex-col gap-4 scroll-mt-24"
                : "bg-primary text-on-primary rounded-DEFAULT p-8 flex flex-col gap-4 scroll-mt-24"
            }
          >
            <span
              className={
                index === 0
                  ? "font-label text-label-md uppercase tracking-widest text-warning"
                  : "font-label text-label-md uppercase tracking-widest text-accent"
              }
            >
              {collection.eyebrow}
            </span>
            <h2
              className={
                index === 0
                  ? "font-headline text-display-lg-mobile lg:text-display-lg text-primary"
                  : "font-headline text-display-lg-mobile lg:text-display-lg text-on-primary"
              }
            >
              {collection.title}
            </h2>
            <p
              className={
                index === 0
                  ? "font-body text-body-md text-on-surface-variant"
                  : "font-body text-body-md text-on-surface-dark"
              }
            >
              {collection.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}