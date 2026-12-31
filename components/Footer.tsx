import Link from "next/link";
import CopyrightYear from "./CopyrightYear";
import { business, whatsappLink } from "@/lib/business";

export default function Footer() {
  const enquiryLink = whatsappLink(
    "Hello CARWASH2HYD, I would like to know more about your car wash services."
  );

  return (
    <footer className="border-t border-white/10 bg-[#101211] px-5 pb-[calc(6rem+env(safe-area-inset-bottom))] pt-16 text-white md:pb-12 md:pt-20 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="text-[19px] font-semibold tracking-[0.2em]">
              CARWASH<span className="text-champagne-bright">2HYD</span>
            </p>
            <p className="mt-2 text-[10px] font-medium uppercase tracking-[0.26em] text-white/45">
              {business.tagline}
            </p>
            <p className="mt-6 max-w-sm text-[13px] leading-[1.8] text-white/60">
              Daily Car Wash monthly memberships at {business.location} and
              one-time doorstep washing across selected areas of Hyderabad.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-bright">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-[13px] text-white/65">
              <li>
                <Link href="#about" className="transition-colors hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="#how-it-works" className="transition-colors hover:text-white">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="#coverage" className="transition-colors hover:text-white">
                  Location &amp; Coverage
                </Link>
              </li>
              <li>
                <Link href="#contact" className="transition-colors hover:text-white">
                  Booking Enquiry
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-bright">
              Services
            </h3>
            <ul className="mt-5 space-y-3 text-[13px] text-white/65">
              <li>
                <Link href="#daily-wash" className="transition-colors hover:text-white">
                  Daily Car Wash
                </Link>
              </li>
              <li>
                <Link href="#on-demand" className="transition-colors hover:text-white">
                  On-Demand Car Wash
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-bright">
              Contact
            </h3>
            <p className="mt-5 text-[13px] text-white/65">{business.location}</p>
            <a
              href={business.phoneHref}
              className="mt-2.5 inline-block text-[14px] font-medium tabular-nums text-white transition-colors hover:text-champagne-bright"
            >
              +91 {business.phoneDisplay}
            </a>
            <p className="mt-2 text-[12px] text-white/45">
              {business.dailyServiceDays} service days / month · {business.weeklyHoliday} off
            </p>
            <div className="mt-6">
              <a
                href={enquiryLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center border border-champagne-bright px-5 text-[11px] font-semibold uppercase tracking-[0.14em] text-champagne-bright transition-colors hover:bg-champagne-bright hover:text-ink"
              >
                WhatsApp Enquiry <span aria-hidden="true" className="ml-2">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 pt-7 text-[11px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {business.name}. All rights reserved.
          </p>
          <p>Hyderabad, Telangana</p>
        </div>
      </div>
    </footer>
  );
}
