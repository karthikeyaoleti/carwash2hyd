import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CARWASH2HYD | Your Car. Our Care.",
  description:
    "Daily Car Wash monthly memberships at Raidurg, Hyderabad, and one-time on-demand doorstep car wash services across Gachibowli, Financial District, Kondapur, Raidurg, and Kokapet.",
  applicationName: "CARWASH2HYD",
  openGraph: {
    title: "CARWASH2HYD | A Cleaner Car. Every Day.",
    description:
      "Reliable car care at Raidurg, with convenient doorstep washing across selected areas of Hyderabad.",
    siteName: "CARWASH2HYD",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#e9eef2",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-paper text-foreground antialiased">{children}</body>
    </html>
  );
}
