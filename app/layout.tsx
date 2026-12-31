import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "CARWASH2HYD | Considered Car Care in Hyderabad",
  description:
    "Daily car wash memberships in Raidurg and on-demand doorstep car wash services across selected Hyderabad areas. Enquire with CARWASH2HYD.",
  applicationName: "CARWASH2HYD",
  openGraph: {
    title: "CARWASH2HYD | Your Car. Our Care.",
    description:
      "Daily car wash memberships in Raidurg and on-demand doorstep car care in selected Hyderabad areas.",
    siteName: "CARWASH2HYD",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#171817",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
