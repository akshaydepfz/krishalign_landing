import { MaterialIcon } from "@/components/MaterialIcon";

const commitments = [
  {
    icon: "flight_takeoff",
    title: "Responsible Drone Operations",
    description:
      "Safety-first protocols, human oversight, and strict regulatory compliance (approvals pursued per jurisdiction).",
  },
  {
    icon: "shield",
    title: "Data Privacy & Governance",
    description:
      "Respecting farmer ownership of field data and transparent digital practices.",
  },
  {
    icon: "hub",
    title: "Global Agritech Collaboration",
    description:
      "Inviting drone manufacturers, AI labs, universities, and EIT Food ecosystem stakeholders to collaborate.",
  },
] as const;

export function ResponsibleInnovationSection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-primary text-on-primary">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 md:grid-cols-3 gap-6">
        {commitments.map((item) => (
          <div
            key={item.title}
            className="bg-surface-dark/40 border border-outline/30 rounded-DEFAULT p-6 flex flex-col gap-3"
          >
            <MaterialIcon name={item.icon} className="text-headline-md text-accent" />
            <h3 className="font-headline text-title-md text-on-primary">{item.title}</h3>
            <p className="font-body text-body-sm text-on-surface-dark">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}