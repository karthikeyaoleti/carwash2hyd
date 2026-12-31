import Link from "next/link";

const options = [
  {
    number: "01",
    eyebrow: "MONTHLY MEMBERSHIP",
    title: "Daily Wash & Mopping",
    description: "A recurring car-care plan with five included services, available at the fixed Raidurg location.",
    detail: "Raidurg, Hyderabad",
    href: "#daily-membership",
    action: "View membership plans",
  },
  {
    number: "02",
    eyebrow: "ONE-TIME SERVICE",
    title: "On-Demand Car Wash",
    description: "Choose the cleaning services you need and request a doorstep visit in one of the listed service areas.",
    detail: "Five selected Hyderabad areas",
    href: "#on-demand",
    action: "Explore doorstep services",
  },
];

export default function BookingOptions() {
  return (
    <section className="border-y border-line bg-white px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-9 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.24em] text-champagne">Choose your service</p>
            <h2 className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">Two ways to care for your car.</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted">A recurring membership or a one-time doorstep service. Choose the option that fits your requirement.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {options.map((option) => (
            <article key={option.number} className="flex min-h-[260px] flex-col border border-line bg-paper p-7 md:p-9">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-[0.18em] text-champagne">{option.number}</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{option.eyebrow}</span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight text-ink">{option.title}</h3>
              <p className="mt-3 max-w-lg text-sm leading-7 text-muted">{option.description}</p>
              <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-7">
                <span className="text-xs font-semibold text-ink">{option.detail}</span>
                <Link href={option.href} className="text-sm font-semibold text-ink underline decoration-champagne decoration-2 underline-offset-4 hover:text-champagne">{option.action} ↗</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
