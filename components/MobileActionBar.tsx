import { business, whatsappLink } from "@/lib/business";

export default function MobileActionBar() {
  const enquiryLink = whatsappLink(
    "Hello CARWASH2HYD, I would like to enquire about a car wash."
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-2 border-t border-white/15 bg-ink/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden">
      <a
        href={business.phoneHref}
        className="flex min-h-14 items-center justify-center border-r border-white/10 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
      >
        Call Now
      </a>
      <a
        href={enquiryLink}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center bg-champagne-bright text-[11px] font-semibold uppercase tracking-[0.16em] text-ink"
      >
        WhatsApp ↗
      </a>
    </div>
  );
}
