import "./globals.css";
import { SiteFooter, SiteHeader } from "../components/SiteChrome";

export const metadata = {
  title: "LeanBox — Your macros. On repeat.",
  description:
    "High-protein meal subscriptions built for real routines in Guwahati. Explore the 6-day menu, compare plans and check your delivery zone.",
  openGraph: {
    title: "LeanBox — Your macros. On repeat.",
    description: "Precision nutrition. Zero prep. Made for Guwahati.",
    type: "website",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
