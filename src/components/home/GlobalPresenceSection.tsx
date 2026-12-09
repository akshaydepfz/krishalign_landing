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
            <svg
              viewBox="0 0 800 380"
              className="w-full h-auto"
              role="img"
              aria-label="KrishAlign global corridor map highlighting India, United Kingdom, and international expansion"
            >
              <rect width="800" height="380" rx="8" fill="#09261C" />
              <g stroke="#244F3E" strokeWidth="0.75" opacity="0.6">
                <line x1="0" y1="95" x2="800" y2="95" />
                <line x1="0" y1="190" x2="800" y2="190" />
                <line x1="0" y1="285" x2="800" y2="285" />
                <line x1="200" y1="0" x2="200" y2="380" />
                <line x1="400" y1="0" x2="400" y2="380" />
                <line x1="600" y1="0" x2="600" y2="380" />
              </g>
              <path
                d="M90,95 L220,85 L250,145 L180,175 L125,160 Z"
                fill="#244F3E"
                opacity="0.55"
              />
              <path
                d="M185,205 L265,215 L245,320 L195,305 Z"
                fill="#244F3E"
                opacity="0.55"
              />
              <path
                d="M350,80 L470,75 L490,130 L360,135 Z"
                fill="#244F3E"
                opacity="0.7"
              />
              <path
                d="M370,160 L475,165 L455,295 L385,280 Z"
                fill="#244F3E"
                opacity="0.55"
              />
              <path
                d="M490,90 L690,85 L710,185 L550,210 L495,160 Z"
                fill="#244F3E"
                opacity="0.7"
              />
              <path
                d="M635,245 L725,250 L710,315 L630,305 Z"
                fill="#244F3E"
                opacity="0.55"
              />
              <path
                d="M575,175 Q475,85 375,98"
                fill="none"
                stroke="#C5A367"
                strokeWidth="2"
                strokeDasharray="5 4"
              />
              <path
                d="M375,98 Q275,75 185,125"
                fill="none"
                stroke="#81B83D"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.75"
              />
              <path
                d="M575,175 Q645,195 680,265"
                fill="none"
                stroke="#81B83D"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                opacity="0.75"
              />
              <circle cx="575" cy="175" r="14" fill="#81B83D" opacity="0.25" />
              <circle cx="575" cy="175" r="6" fill="#81B83D" />
              <text
                x="575"
                y="205"
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Manrope, sans-serif"
                fontSize="13"
                fontWeight="700"
              >
                INDIA (HQ)
              </text>
              <circle cx="375" cy="98" r="14" fill="#C5A367" opacity="0.25" />
              <circle cx="375" cy="98" r="6" fill="#C5A367" />
              <text
                x="375"
                y="75"
                textAnchor="middle"
                fill="#C5A367"
                fontFamily="Manrope, sans-serif"
                fontSize="13"
                fontWeight="700"
              >
                UNITED KINGDOM
              </text>
              <circle cx="185" cy="125" r="5" fill="#BEEDD6" />
              <text
                x="185"
                y="148"
                textAnchor="middle"
                fill="#BEEDD6"
                fontFamily="Inter, sans-serif"
                fontSize="11"
              >
                Americas
              </text>
              <circle cx="680" cy="265" r="5" fill="#BEEDD6" />
              <text
                x="680"
                y="288"
                textAnchor="middle"
                fill="#BEEDD6"
                fontFamily="Inter, sans-serif"
                fontSize="11"
              >
                Asia-Pacific
              </text>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}