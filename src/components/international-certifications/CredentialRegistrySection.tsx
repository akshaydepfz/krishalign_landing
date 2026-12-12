import { credentialRegistry } from "@/lib/internationalCertifications";

export function CredentialRegistrySection() {
  return (
    <section className="py-section-md lg:py-section-lg bg-surface">
      <div className="max-w-[1440px] mx-auto px-page-margin-mobile lg:px-page-margin flex flex-col gap-8">
        <h2 className="font-headline text-display-lg-mobile lg:text-display-lg text-primary">
          Credential Registry
        </h2>
        <div className="overflow-x-auto border border-outline-variant rounded-DEFAULT">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant">
                <th className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant p-4">
                  Issuing Body
                </th>
                <th className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant p-4">
                  Credential
                </th>
                <th className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant p-4">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {credentialRegistry.map((row) => (
                <tr
                  key={`${row.issuingBody}-${row.credential}`}
                  className="border-b border-outline-variant last:border-b-0"
                >
                  <td className="font-body text-body-md text-primary p-4">
                    {row.issuingBody}
                  </td>
                  <td className="font-body text-body-md text-on-surface-variant p-4">
                    {row.credential}
                  </td>
                  <td className="font-label text-label-sm text-warning p-4">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}