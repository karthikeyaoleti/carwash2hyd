import Image from "next/image";

export default function BrandShowcase() {
  return (
    <section
      aria-label="CARWASH2HYD promotional showcase"
      className="w-full overflow-hidden border-y border-[#c7d2dc] bg-[#101211]"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Image
          src="/images/carwash2hyd-promo.jpg"
          alt="CARWASH2HYD specialist washing a foam-covered black car beneath the CARWASH2HYD banner"
          width={1536}
          height={1024}
          quality={90}
          sizes="(max-width: 1440px) 100vw, 1440px"
          className="block h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}
