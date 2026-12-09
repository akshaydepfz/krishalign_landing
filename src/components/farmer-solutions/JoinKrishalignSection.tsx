export function JoinKrishalignSection() {
  return (
    <section
      id="join-krishalign"
      className="py-section-md lg:py-section-lg bg-surface scroll-mt-20"
    >
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 flex flex-col gap-4">
          <span className="font-label text-label-md uppercase tracking-widest text-warning">
            Farmer Registration
          </span>
          <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
            Let&apos;s Grow Together.
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Register your interest to connect with KrishAlign agricultural
            advisors, diagnostic services, and regional programs.
          </p>
        </div>
        <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-md p-8">
          <form className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
            <div>
              <label className="block font-label text-label-md text-primary mb-1">
                Crop Type
              </label>
              <input
                type="text"
                name="cropType"
                placeholder="e.g., Maize, Tomato, Rice"
                className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
              />
            </div>
            <div>
              <label className="block font-label text-label-md text-primary mb-1">
                Farm Size
              </label>
              <input
                type="text"
                name="farmSize"
                placeholder="Acres / Hectares"
                className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-label text-label-md text-primary mb-1">
                Required Service
              </label>
              <select
                name="requiredService"
                className="w-full rounded-sm border-outline-variant bg-surface text-body-sm"
                defaultValue="Soil & Water Testing"
              >
                <option>Soil & Water Testing</option>
                <option>Crop Advisory</option>
                <option>Agricultural Inputs</option>
                <option>Market Connectivity</option>
              </select>
            </div>
            <div className="sm:col-span-2 flex items-center gap-2 pt-1">
              <input
                type="checkbox"
                id="farmer-consent"
                name="consent"
                className="rounded-sm border-outline-variant text-primary"
              />
              <label
                htmlFor="farmer-consent"
                className="font-body text-body-sm text-on-surface-variant"
              >
                I agree to KrishAlign&apos;s privacy policy and consent to
                agricultural service contact.
              </label>
            </div>
            <div className="sm:col-span-2 pt-2">
              <button
                type="button"
                className="px-6 py-3.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:bg-surface-dark transition-colors duration-state-change"
              >
                Connect With KrishAlign
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}