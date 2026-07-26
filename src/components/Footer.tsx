import Link from "next/link";
import { services } from "@/lib/services-data";
import { IconMail, IconMapPin, IconPhone } from "./icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-ink text-white">
      <div className="container-px mx-auto max-w-7xl py-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="text-lg font-bold tracking-tight text-white">
              PK<span className="text-green">Accountax</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              Bookkeeping, accounting, payroll, tax, and financial management for startups, SMEs,
              and corporations across the U.S.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/50">Services</h3>
            <ul className="mt-4 space-y-3">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-sm text-white/70 transition-colors hover:text-green"
                  >
                    {service.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/50">Company</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link href="/about" className="text-sm text-white/70 transition-colors hover:text-green">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-sm text-white/70 transition-colors hover:text-green">
                  Services overview
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-white/70 transition-colors hover:text-green">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-white/70 transition-colors hover:text-green">
                  Privacy policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-white/50">Contact</h3>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href="mailto:info@pkaccountax.com"
                  className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-green"
                >
                  <IconMail className="h-4 w-4 shrink-0" />
                  info@pkaccountax.com
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <IconPhone className="h-4 w-4 shrink-0" />
                <span>Response within one business day</span>
              </li>
              <li className="flex items-center gap-2 text-sm text-white/70">
                <IconMapPin className="h-4 w-4 shrink-0" />
                <span>United States</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} PKAccountax. All rights reserved.</p>
          <p>Mehmood Khan &middot; Founder &amp; Principal, Managing Director</p>
        </div>
      </div>
    </footer>
  );
}
