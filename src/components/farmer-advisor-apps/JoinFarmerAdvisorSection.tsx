export function JoinFarmerAdvisorSection() {
  return (
    <section
      id="join-krishalign"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <FarmerRegistrationPanel />
        <AdvisorRegistrationPanel />
      </div>
    </section>
  );
}

function FarmerRegistrationPanel() {
  return (
    <div
      id="farmer-registration"
      className="bg-surface-container-low border border-outline-variant rounded-md p-8 scroll-mt-24"
    >
      <span className="font-label text-label-md uppercase tracking-widest text-warning">
        Grower Onboarding
      </span>
      <h2 className="mt-3 font-headline text-display-lg-mobile lg:text-display-lg text-primary">
        I Am a Farmer
      </h2>
      <p className="mt-3 font-body text-body-md text-on-surface-variant">
        Register for KrishAlign Farmer early access, Nano Krishi soil testing,
        and local advisory support.
      </p>
      <form className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-label text-label-md text-primary mb-1">
            Farmer Name
          </label>
          <input
            type="text"
            name="farmerName"
            placeholder="Full Name"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block font-label text-label-md text-primary mb-1">
            Mobile Number
          </label>
          <input
            type="tel"
            name="mobile"
            placeholder="+91"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block font-label text-label-md text-primary mb-1">
            State
          </label>
          <input
            type="text"
            name="state"
            placeholder="State"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
          />
        </div>
        <div>
          <label className="block font-label text-label-md text-primary mb-1">
            District
          </label>
          <input
            type="text"
            name="district"
            placeholder="District"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
          />
        </div>
        <div className="sm:col-span-2 pt-2">
          <button
            type="button"
            className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
          >
            Register as a Farmer
          </button>
        </div>
      </form>
    </div>
  );
}

function AdvisorRegistrationPanel() {
  return (
    <div
      id="advisor-registration"
      className="bg-primary text-on-primary rounded-md p-8 scroll-mt-24"
    >
      <span className="font-label text-label-md uppercase tracking-widest text-accent">
        Agronomist Network
      </span>
      <h2 className="mt-3 font-headline text-display-lg-mobile lg:text-display-lg text-on-primary">
        I Am an Agricultural Advisor
      </h2>
      <p className="mt-3 font-body text-body-md text-on-surface-dark">
        Join the KrishAlign Advisor network to support growers with science-backed
        diagnostics and field guidance.
      </p>
      <form className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block font-label text-label-md text-on-primary mb-1">
            Full Name
          </label>
          <input
            type="text"
            name="advisorName"
            placeholder="Full Name"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm text-on-surface"
          />
        </div>
        <div>
          <label className="block font-label text-label-md text-on-primary mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm text-on-surface"
          />
        </div>
        <div className="sm:col-span-2">
          <label className="block font-label text-label-md text-on-primary mb-1">
            Region of Operation
          </label>
          <input
            type="text"
            name="region"
            placeholder="State / District cluster"
            className="w-full rounded-sm border-outline-variant bg-surface text-body-sm text-on-surface"
          />
        </div>
        <div className="sm:col-span-2 pt-2">
          <button
            type="button"
            className="px-6 py-3.5 rounded-sm bg-secondary text-on-secondary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change"
          >
            Join Advisor Network
          </button>
        </div>
      </form>
    </div>
  );
}