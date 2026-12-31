import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "gold" | "outline" | "dark";
  className?: string;
  external?: boolean;
};

const variants = {
  gold: "bg-champagne text-ink hover:bg-[#c4a873]",
  outline: "border border-ink/20 text-ink hover:border-champagne hover:bg-champagne hover:text-ink",
  dark: "bg-ink text-white hover:bg-[#30322f]",
};

export default function ButtonLink({
  href,
  children,
  variant = "gold",
  className = "",
  external = false,
}: ButtonLinkProps) {
  const classes = `inline-flex min-h-12 items-center justify-center rounded-none px-6 py-3 text-sm font-semibold tracking-wide transition-colors duration-200 ${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
      </a>
    );
  }

  return <Link href={href} className={classes}>{children}</Link>;
}
