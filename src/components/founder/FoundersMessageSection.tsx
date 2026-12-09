export function FoundersMessageSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-6">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Founder&apos;s Message
          </span>
          <blockquote className="font-headline text-headline-lg-mobile lg:text-display-lg text-on-primary text-balance">
            &ldquo;Our ambition is not simply to produce more food, but to build
            agricultural systems that nourish people, empower farmers and protect
            the resources that future generations depend on.&rdquo;
          </blockquote>
          <div className="w-16 h-0.5 bg-accent" />
          <p className="font-label text-label-lg text-accent">
            Kundarapu Kartheek — Founder & CEO, KrishAlign
          </p>
        </div>
      </div>
    </section>
  );
}