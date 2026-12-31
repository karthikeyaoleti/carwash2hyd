import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "champagne" | "outline-dark" | "outline-light" | "solid-dark";
  className?: string;
  external?: boolean;
};

const variants = {
  champagne:
    "border border-champagne-bright bg-champagne-bright text-ink hover:border-[#d3ba88] hover:bg-[#d3ba88]",
  "outline-dark":
    "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper",
  "outline-light":
    "border border-white/40 bg-transparent text-white hover:border-champagne-bright hover:text-champagne-bright",
  "solid-dark":
    "border border-ink bg-ink text-paper hover:border-champagne hover:bg-champagne hover:text-ink",
};

export default function ButtonLink({
  href,
  children,
  variant = "champagne",
  className = "",
  external = false,
}: ButtonLinkProps) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-none px-7 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
