import { strategicPartnerTypes } from "@/lib/investorsPartnerships";

export function StrategicPartnershipsSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface-container-low border-y border-outline-variant">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-10">
        <div className="max-w-2xl flex flex-col gap-3">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Collaboration
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Strategic Partnership Opportunities.
          </h2>
        </div>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0">
          {strategicPartnerTypes.map((partner) => (
            <li
              key={partner.title}
              className="bg-surface border border-outline-variant rounded-DEFAULT p-5 flex flex-col gap-2"
            >
              <h3 className="font-headline text-body-sm font-semibold text-primary">
                {partner.title}
              </h3>
              <p className="font-body text-body-sm text-on-surface-variant">
                {partner.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}