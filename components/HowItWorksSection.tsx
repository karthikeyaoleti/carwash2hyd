import Reveal from "./Reveal";

const steps = [
  {
    number: "01",
    title: "Choose your service",
    description:
      "Select a Daily Car Wash monthly membership tier for Raidurg, or choose a fixed-price one-time On-Demand Car Wash.",
  },
  {
    number: "02",
    title: "Share car & booking details",
    description:
      "Enter your name, WhatsApp number, car brand and model, and preferred schedule. Doorstep requests include your area and address.",
  },
  {
    number: "03",
    title: "Confirm on WhatsApp",
    description:
      "Your formatted enquiry opens in WhatsApp. We reply directly to confirm pricing, slot availability, and your wash schedule.",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 border-b border-rule bg-surface px-5 py-20 lg:px-10 lg:py-28"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-champagne">
              <span aria-hidden="true" className="h-px w-8 bg-champagne" />
              04 / Process
            </p>
            <h2 className="font-display mt-4 text-[42px] font-semibold leading-[1.04] tracking-[-0.02em] text-ink sm:text-[52px] lg:text-[58px]">
              How it works
            </h2>
          </div>
          <p className="max-w-md text-[14px] leading-[1.75] text-muted">
            No account creation or online payment required upfront. Every
            enquiry is confirmed directly with you on WhatsApp or phone.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-10 border-l border-rule-strong pl-7 md:mt-16 md:grid-cols-3 md:gap-12 md:border-l-0 md:border-t md:pl-0 md:pt-12">
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 90} className="relative">
              {/* Architectural square marker */}
              <span
                aria-hidden="true"
                className="absolute -left-[32.5px] top-3 h-2.5 w-2.5 bg-champagne md:-top-[53px] md:left-0"
              />
              <span className="font-display block text-[42px] font-semibold leading-none tabular-nums text-champagne/80">
                {step.number}
              </span>
              <h3 className="font-display mt-4 text-[28px] font-semibold leading-[1.15] text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-[14px] leading-[1.8] text-muted">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
