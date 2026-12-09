import { MaterialIcon } from "@/components/MaterialIcon";

const frames = [
  {
    icon: "workspace_premium",
    title: "Official Certificate Frame 01",
    description: "Placeholder for verified corporate or academic recognition.",
  },
  {
    icon: "verified",
    title: "Official Certificate Frame 02",
    description: "Placeholder for accredited laboratory or food safety approval.",
  },
  {
    icon: "public",
    title: "Official Recognition Frame 03",
    description: "Placeholder for international sustainability or innovation award.",
  },
] as const;

export function AwardsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="flex flex-col gap-3 mb-10 max-w-2xl">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Verification & Recognition
          </span>
          <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
            Awards & International Recognition
          </h2>
          <p className="font-body text-body-sm text-on-surface-variant">
            Exhibition frames reserved strictly for verified awards, grants,
            and official institutional certificates. No unverified recognitions
            are displayed.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {frames.map((frame) => (
            <div
              key={frame.title}
              className="bg-surface-container-low border border-dashed border-outline rounded-DEFAULT p-8 flex flex-col items-center justify-center text-center min-h-[220px] gap-3"
            >
              <MaterialIcon
                name={frame.icon}
                className="text-headline-lg text-warning"
              />
              <h3 className="font-headline text-title-md text-primary">
                {frame.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {frame.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}