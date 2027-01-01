import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { clinic } from "@/lib/clinic";
import ClinicIcon, { type ClinicIconName } from "./ClinicIcon";
import { treatments } from "./treatments/treatmentsData";

type FooterLink = { label: string; href: string };

const legalLinks: FooterLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "Methodology & Citations", href: "/methodology" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
];

/* Same pages as the navbar menu. */
const quickLinks: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "About the Doctor", href: "/doctor" },
  { label: "Treatments", href: "/treatments" },
  { label: "Technology", href: "/technology" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact Us", href: "/contact" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Gallery", href: "/gallery" },
];

/* Comes from the treatments data file, so it always matches the cards and the menu. */
const serviceLinks: FooterLink[] = treatments.map((t) => ({ label: t.name, href: `/treatments/${t.slug}` }));

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
const textLink = `rounded transition-colors hover:text-white hover:underline ${focusRing}`;

export default function Footer() {
  return (
    <footer className="bg-[#0d1030] text-sm text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-4 py-12 md:px-6 md:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className={`mb-6 inline-block rounded ${focusRing}`}>
            <Image src="/logo/safi-logo-on-dark.svg" alt="Safi Eye Care, home page" width={2665} height={1270} className="h-20 w-auto" />
          </Link>
          <p className="mb-7 max-w-md leading-relaxed">{clinic.about}</p>

          <address className="space-y-3 not-italic">
            <Detail icon="phone">
              {clinic.phones.map((phone) => (
                <a key={phone.href} href={phone.href} aria-label={`Phone ${phone.label}`} className={`block w-fit font-semibold ${textLink}`}>
                  {phone.label}
                </a>
              ))}
            </Detail>
            <Detail icon="whatsapp">
              {clinic.whatsapps.map((whatsapp) => (
                <a
                  key={whatsapp.href}
                  href={whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${whatsapp.label}`}
                  className={`block w-fit font-semibold ${textLink}`}
                >
                  {whatsapp.label}
                </a>
              ))}
            </Detail>
            <Detail icon="clock">
              {clinic.days}
              <br />
              {clinic.time}
            </Detail>
            {clinic.addresses.map((address) => (
              <Detail key={address} icon="address">
                {address}
              </Detail>
            ))}
          </address>
        </div>

        <LinkColumn title="Legal & Policies" links={legalLinks} />
        <LinkColumn title="Quick Links" links={quickLinks} />
        <LinkColumn title="Our Services" links={serviceLinks} wide />
      </div>

      {/* The extra space at the bottom (phones) and right (laptops) keeps the text clear of the floating Call and WhatsApp buttons. */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 pb-38 pt-6 md:flex-row md:py-6 md:pl-6 md:pr-24 min-[1440px]:pr-6">
          <div className="flex items-center gap-3">
            <span className="mr-1 text-xs font-medium">Follow Us:</span>
            {clinic.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow us on ${social.label}`}
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-primary hover:text-white ${focusRing}`}
              >
                <ClinicIcon name={social.icon} size={16} />
              </a>
            ))}
          </div>
          <p className="text-center">
            © {clinic.copyrightYear} {clinic.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

function Detail({ icon, children }: { icon: ClinicIconName; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3">
      <ClinicIcon name={icon} size={16} className="mt-0.5 shrink-0 text-white" />
      <div className="min-w-0 space-y-1 [overflow-wrap:anywhere]">{children}</div>
    </div>
  );
}

/* A wide column takes the full width on phones and tablets and splits its links in two. */
function LinkColumn({ title, links, wide = false }: { title: string; links: FooterLink[]; wide?: boolean }) {
  return (
    <nav aria-label={title} className={wide ? "col-span-2 lg:col-span-1" : ""}>
      <h2 className="mb-5 text-sm font-bold tracking-wide text-white">{title}</h2>
      <ul className={wide ? "grid grid-cols-2 gap-x-6 gap-y-1 lg:grid-cols-1" : "space-y-1"}>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={`inline-block py-1 ${textLink}`}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
