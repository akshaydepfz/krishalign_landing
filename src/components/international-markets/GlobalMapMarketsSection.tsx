import { GlobalStrategicCorridorMap } from "@/components/GlobalStrategicCorridorMap";
import {
  internationalMarkets,
  marketStatusLabels,
  type MarketStatusCategory,
} from "@/lib/internationalMarkets";

const statusBadgeClass: Record<MarketStatusCategory, string> = {
  established: "text-secondary border-secondary/40 bg-secondary/10",
  "under-development": "text-accent border-accent/40 bg-accent/10",
  future: "text-on-surface-dark border-on-primary/30 bg-on-primary/5",
};

export function GlobalMapMarketsSection() {
  return (
    <section
      id="global-map"
      className="py-section-md lg:py-section-lg bg-primary text-on-primary scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-accent">
            Geographic Footprint & Outlook
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
            Established Foundation. Prospective Horizons.
          </h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {(
            Object.entries(marketStatusLabels) as [
              MarketStatusCategory,
              string,
            ][]
          ).map(([, label]) => (
            <span
              key={label}
              className="font-label text-label-sm uppercase tracking-wide px-3 py-1.5 rounded-sm border border-on-primary/25 text-on-surface-dark"
            >
              {label}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <ul className="lg:col-span-5 flex flex-col gap-4 list-none p-0 m-0">
            {internationalMarkets.map((market) => (
              <li
                key={market.region}
                className="bg-surface-dark/40 border border-on-primary/20 rounded-DEFAULT p-5 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-headline text-title-md text-on-primary">
                    {market.region}
                  </h3>
                  <span
                    className={`font-label text-label-sm uppercase tracking-wide px-2.5 py-1 rounded-sm border ${statusBadgeClass[market.status]}`}
                  >
                    {market.statusDetail}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-dark">
                  {market.description}
                </p>
              </li>
            ))}
          </ul>
          <div className="lg:col-span-7 border border-on-primary/20 rounded-DEFAULT p-6 bg-surface-dark/30">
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