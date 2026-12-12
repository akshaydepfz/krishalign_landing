import { GlobalStrategicCorridorMap } from "@/components/GlobalStrategicCorridorMap";

const regions = [
  {
    color: "bg-secondary",
    name: "India",
    role: "Foundation & R&D Hub",
    roleClass: "text-primary",
  },
  {
    color: "bg-accent",
    name: "United Kingdom",
    role: "Target Market & Research",
    roleClass: "text-warning",
  },
  {
    color: "bg-primary",
    name: "Global Expansion",
    role: "Future International Markets",
    roleClass: "text-on-surface-variant",
  },
] as const;

export function GlobalPresenceSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="font-label text-label-md uppercase tracking-widest text-warning">
              International Footprint
            </span>
            <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-primary">
              Global Presence & Ambitions
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Rooted in India&apos;s agricultural heartland, KrishAlign is
              building strategic research and commercial pathways into the United
              Kingdom and international food markets.
            </p>
            <div className="flex flex-col gap-3 pt-2">
              {regions.map((region) => (
                <div
                  key={region.name}
                  className="flex items-center justify-between p-4 bg-surface-container-low border border-outline-variant rounded-DEFAULT"
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-3 h-3 rounded-full ${region.color}`} />
                    <span className="font-headline text-title-md text-primary">
                      {region.name}
                    </span>
                  </div>
                  <span className={`font-label text-label-md ${region.roleClass}`}>
                    {region.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7 bg-primary text-on-primary rounded-md p-8 border border-outline-variant">
            <div className="flex items-center justify-between mb-6">
              <span className="font-label text-label-md uppercase tracking-widest text-accent">
                Strategic Corridor
              </span>
              <span className="font-body text-body-sm text-on-surface-dark">
                India — United Kingdom — Global
              </span>
            </div>
            <GlobalStrategicCorridorMap />
          </div>
        </div>
      </div>
    </section>
  );
}