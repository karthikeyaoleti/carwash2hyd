import Reveal from "./Reveal";
import { business } from "@/lib/business";

const facts = [
  { label: "Brand", value: business.name },
  { label: "Fixed location", value: business.location },
  {
    label: "Membership schedule",
    value: `${business.dailyServiceDays} days / month · ${business.weeklyHoliday} off`,
  },
  {
    label: "Call / WhatsApp",
    value: `+91 ${business.phoneDisplay}`,
    href: business.phoneHref,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b border-rule bg-surface px-5 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
            <span aria-hidden="true" className="h-px w-8 bg-champagne" />
            01 / About
          </p>
          <h2 className="font-display mt-5 text-[42px] font-semibold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[58px]">
            Dependable car care, kept straightforward.
          </h2>
          <p className="mt-6 border-l-2 border-champagne pl-4 text-[12px] font-semibold uppercase tracking-[0.2em] text-muted">
            {business.tagline}
          </p>
        </Reveal>

        <Reveal delay={100} className="lg:col-span-7 lg:pt-6">
          <div className="max-w-2xl space-y-5 text-[15px] leading-[1.85] text-muted sm:text-[16px]">
            <p>
              CARWASH2HYD offers two clear car-care options in Hyderabad: a
              monthly <strong className="font-semibold text-ink">Daily Car Wash</strong>{" "}
              membership at our fixed Raidurg location, and one-time{" "}
              <strong className="font-semibold text-ink">On-Demand Car Wash</strong>{" "}
              doorstep visits across five selected areas.
            </p>
            <p>
              Every membership and one-time wash includes the same five core
              care steps with transparent vehicle-category pricing. Book
              directly over WhatsApp or phone.
            </p>
          </div>

          <dl className="mt-12 grid border-t border-rule-strong sm:grid-cols-2">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-rule py-5 sm:odd:pr-8 sm:even:border-l sm:even:pl-8"
              >
                <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-[15px] font-semibold text-ink">
                  {fact.href ? (
                    <a
                      href={fact.href}
                      className="tabular-nums transition-colors hover:text-champagne"
                    >
                      {fact.value}
                    </a>
                  ) : (
                    fact.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
