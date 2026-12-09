export function PhilosophySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 flex flex-col gap-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              Our Philosophy
            </span>
            <h2 className="font-headline text-display-xl-mobile lg:text-display-xl text-on-primary">
              Science. Technology. Tradition.
            </h2>
          </div>
          <div className="lg:col-span-5 flex flex-col gap-4 border-l-2 border-accent pl-6">
            <p className="font-body text-body-lg text-on-surface-dark text-pretty">
              We respect the generational wisdom of agricultural communities
              while applying modern laboratory science, artificial intelligence,
              and responsible engineering to solve today&apos;s ecological and
              nutritional challenges.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}