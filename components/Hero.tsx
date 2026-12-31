import Image from "next/image";
import ButtonLink from "./ButtonLink";
import { business, whatsappLink } from "@/lib/business";

export default function Hero() {
  const enquiryUrl = whatsappLink(
    "Hello CARWASH2HYD, I would like to book or enquire about your car wash services."
  );

  return (
    <section
      id="home"
      className="relative flex min-h-[max(680px,100svh)] flex-col justify-end overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/hero.webp"
        alt="Illustrative photograph of a car exterior receiving a hand foam wash"
        fill
        priority
        quality={90}
        sizes="100vw"
        className="object-cover object-[center_35%]"
      />

      {/* Restrained directional scrim for crisp editorial legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111110]/92 via-[#111110]/55 to-[#111110]/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111110]/78 via-[#111110]/35 to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-12 pt-36 lg:px-10 lg:pb-14">
        <div className="max-w-3xl">
          <p className="hero-reveal mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.26em] text-champagne-bright">
            <span aria-hidden="true" className="h-px w-10 bg-champagne-bright/80" />
            {business.location}
          </p>

          <h1 className="hero-reveal-delay-1 font-display text-[54px] font-semibold leading-[0.98] tracking-[-0.02em] text-white sm:text-[72px] lg:text-[88px]">
            Your Car.
            <br />
            <span className="text-champagne-bright">Our Care.</span>
          </h1>

          <p className="hero-reveal-delay-2 mt-7 max-w-xl text-[15px] leading-[1.8] text-white/80 sm:text-[17px]">
            Reliable car care at Raidurg, with convenient doorstep washing across
            selected areas of Hyderabad.
          </p>

          <div className="hero-reveal-delay-3 mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="#daily-wash" variant="champagne">
              Explore Our Services
              <span aria-hidden="true" className="ml-2.5 text-[14px]">
                ↓
              </span>
            </ButtonLink>
            <ButtonLink href={enquiryUrl} variant="outline-light" external>
              Book via WhatsApp
              <span aria-hidden="true" className="ml-2.5 text-[13px]">
                ↗
              </span>
            </ButtonLink>
          </div>
        </div>

        <div className="hero-reveal-delay-3 mt-14 grid gap-4 border-t border-white/15 pt-6 text-[11px] uppercase tracking-[0.18em] text-white/70 sm:mt-16 sm:grid-cols-3 sm:gap-6">
          <div className="flex items-center justify-between sm:block">
            <span className="text-white/45">Monthly Membership</span>
            <p className="mt-0 font-medium text-white sm:mt-1.5">
              {business.location} only
            </p>
          </div>
          <div className="flex items-center justify-between sm:block sm:border-l sm:border-white/15 sm:pl-6">
            <span className="text-white/45">Schedule</span>
            <p className="mt-0 font-medium text-white sm:mt-1.5">
              {business.dailyServiceDays} days / month · {business.weeklyHoliday} off
            </p>
          </div>
          <div className="flex items-center justify-between sm:block sm:border-l sm:border-white/15 sm:pl-6">
            <span className="text-white/45">On-Demand Doorstep</span>
            <p className="mt-0 font-medium text-white sm:mt-1.5">
              5 selected Hyderabad areas
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
