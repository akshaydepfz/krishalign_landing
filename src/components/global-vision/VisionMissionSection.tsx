export function VisionMissionSection() {
  return (
    <section
      id="vision-mission"
      className="py-section-md lg:py-section-lg bg-primary text-on-primary"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-outline/40 pb-14">
          <div className="lg:col-span-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              OUR VISION
            </span>
          </div>
          <div className="lg:col-span-8">
            <h2 className="font-headline text-headline-lg-mobile lg:text-display-lg text-on-primary text-pretty">
              A world where sustainable agriculture, scientific innovation and
              better nutrition contribute to healthier communities and a
              resilient planet.
            </h2>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4">
            <span className="font-label text-label-md uppercase tracking-widest text-accent">
              OUR MISSION
            </span>
          </div>
          <div className="lg:col-span-8">
            <p className="font-headline text-headline-md text-on-surface-dark text-pretty">
              Empowering farmers with agricultural knowledge, quality inputs,
              scientific diagnostics, digital technology and market opportunities
              while improving access to quality-focused food products.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}