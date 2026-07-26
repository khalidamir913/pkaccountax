import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const siteUrl = "https://pkaccountax.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "PKAccountax | Bookkeeping, Accounting, Payroll & Tax",
    template: "%s | PKAccountax",
  },
  description:
    "PKAccountax provides bookkeeping, accounting, payroll, tax preparation & planning, and fractional CFO services for U.S. startups, SMEs, and corporations.",
  openGraph: {
    title: "PKAccountax | Your numbers, handled.",
    description:
      "Bookkeeping, accounting, payroll, tax preparation & planning, and financial management for U.S. startups, SMEs, and corporations.",
    url: siteUrl,
    siteName: "PKAccountax",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PKAccountax | Your numbers, handled.",
    description:
      "Bookkeeping, accounting, payroll, tax preparation & planning, and financial management for U.S. startups, SMEs, and corporations.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="flex min-h-screen flex-col bg-white font-sans text-ink antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
