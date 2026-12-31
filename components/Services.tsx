import ButtonLink from "./ButtonLink";
import { dailyInclusions, dailyPlans, onDemandServices, business } from "@/lib/business";

export default function Services() {
  return (
    <section id="services" className="bg-paper px-5 py-20 md:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.24em] text-champagne">Services & membership</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-ink md:text-5xl">Straightforward car care. Clear choices.</h2>
          <p className="mt-5 text-sm leading-8 text-muted md:text-base">Choose a monthly membership for regular care or select individual services for a one-time doorstep request.</p>
        </div>

        <div id="daily-membership" className="mt-16 scroll-mt-28">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-champagne">01 / Monthly membership</p>
              <h3 className="mt-3 text-2xl font-semibold text-ink md:text-3xl">Daily Wash & Mopping</h3>
              <p className="mt-2 text-sm text-muted">Available at the fixed {business.location} location.</p>
            </div>
            <p className="text-xs font-semibold text-muted">26 service days per month · Wednesday weekly off</p>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {dailyPlans.map((plan, index) => (
              <article key={plan.vehicle} className={`flex flex-col border p-5 ${index === 3 ? "border-champagne bg-white shadow-[0_10px_32px_rgba(23,24,23,0.06)]" : "border-line bg-white"}`}>
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted">{String(index + 1).padStart(2, "0")}</p>
                <h4 className="mt-5 min-h-10 text-base font-semibold text-ink">{plan.vehicle}</h4>
                <p className="mt-3 text-2xl font-semibold tracking-tight text-ink">₹{plan.price.toLocaleString("en-IN")}<span className="ml-1 text-xs font-normal text-muted">/ month</span></p>
                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-champagne">Included in plan</p>
                  <p className="mt-2 text-xs leading-6 text-muted">All five listed daily care services.</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-5 grid gap-3 border border-line bg-white p-5 sm:grid-cols-2 lg:grid-cols-5">
            {dailyInclusions.map((service) => (
              <div key={service} className="flex items-start gap-2 text-xs font-medium leading-5 text-ink">
                <span aria-hidden="true" className="mt-px text-champagne">✓</span>{service}
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-xl text-xs leading-6 text-muted">The five services listed above are included across all five vehicle categories.</p>
            <ButtonLink href="#contact">Enquire about membership</ButtonLink>
          </div>
        </div>

        <div id="on-demand" className="mt-20 scroll-mt-28 bg-ink px-6 py-9 text-white md:mt-28 md:px-10 md:py-12">
          <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-champagne">02 / One-time service</p>
              <h3 className="mt-4 text-3xl font-semibold leading-tight tracking-tight md:text-4xl">On-Demand Car Wash</h3>
              <p className="mt-4 text-sm leading-7 text-white/65">Request a doorstep visit and select the services you need. Pricing can be confirmed directly with the business.</p>
              <div className="mt-8">
                <ButtonLink href="#contact">Request a doorstep service</ButtonLink>
              </div>
            </div>
            <div>
              <p className="mb-5 text-[10px] font-bold uppercase tracking-[0.2em] text-white/45">Available service options</p>
              <div className="grid gap-x-8 sm:grid-cols-2">
                {onDemandServices.map((service, index) => (
                  <div key={service} className="flex gap-4 border-t border-white/15 py-5">
                    <span className="text-xs font-semibold text-champagne">0{index + 1}</span>
                    <span className="text-sm font-medium text-white/90">{service}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs leading-6 text-white/45">Ask us about any additional requirements when you enquire.</p>
            </div>
          </div>
        </div>

        <div id="areas" className="mt-16 scroll-mt-28 border-b border-line pb-8">
          <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-champagne">Doorstep service coverage</p>
              <h3 className="mt-3 text-2xl font-semibold text-ink">Selected areas in Hyderabad</h3>
            </div>
            <div className="flex max-w-3xl flex-wrap gap-2">
              {business.doorstepAreas.map((area) => (
                <span key={area} className="border border-line bg-white px-4 py-2 text-xs font-medium text-ink">{area}</span>
              ))}
            </div>
          </div>
          <p className="mt-5 text-xs leading-6 text-muted">Daily Wash & Mopping memberships are handled at Raidurg. The areas above apply to on-demand doorstep requests.</p>
        </div>
      </div>
    </section>
  );
}
