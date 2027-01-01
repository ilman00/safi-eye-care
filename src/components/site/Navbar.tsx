"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState, type KeyboardEvent } from "react";
import { technologies } from "./technology/technologyData";
import { treatments } from "./treatments/treatmentsData";

/* Placeholder clinic details: replace everything in this block with the real ones. */
const clinic = {
  phone: { label: "+92 00 0000000", href: "tel:+92000000000" },
  whatsapp: { label: "+92 000 0000000", href: "https://wa.me/920000000000" },
  hours: "OPD: Monday to Saturday",
  socials: [
    { icon: "facebook", label: "Facebook", href: "#" },
    { icon: "instagram", label: "Instagram", href: "#" },
    { icon: "tiktok", label: "TikTok", href: "#" },
    { icon: "youtube", label: "YouTube", href: "#" },
  ] satisfies { icon: IconName; label: string; href: string }[],
};

const booking = { label: "Book Appointment", href: "/book" };

type MenuItem = { label: string; href?: string; children?: { label: string; href: string }[] };

/* The Treatments and Technology lists come from their data files, so the menu always matches the cards. */
const menu: MenuItem[] = [
  { label: "Home", href: "/" },
  { label: "SMILE Pro", href: "/treatments/smile-pro" },
  { label: "PRESBYOND", href: "/treatments/presbyond" },
  {
    label: "Treatments",
    href: "/treatments",
    children: treatments.map((t) => ({ label: t.name, href: `/treatments/${t.slug}` })),
  },
  {
    label: "Technology",
    href: "/technology",
    children: technologies.map((t) => ({ label: t.name, href: `/technology/${t.slug}` })),
  },
  { label: "Testimonials", href: "/testimonials" },
  {
    label: "About",
    children: [
      { label: "About the Doctor", href: "/doctor" },
      { label: "Contact Us", href: "/contact" },
      { label: "Careers", href: "/careers" },
      { label: "Blog", href: "/blog" },
      { label: "Gallery", href: "/gallery" },
    ],
  },
];

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

export default function Navbar() {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const mobileMenu = useRef<HTMLDialogElement>(null);

  function openMobileMenu() {
    mobileMenu.current?.showModal();
    document.documentElement.style.overflow = "hidden"; // the page behind must not scroll
  }

  function closeMobileMenu() {
    mobileMenu.current?.close();
    document.documentElement.style.overflow = "";
  }

  return (
    <>
      <header className="sticky top-0 z-50 w-full">
        <ContactBar />

        <nav aria-label="Main" className="border-b border-slate-100 bg-white shadow-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-[75px] lg:px-6 xl:px-8">
            <Logo className="h-12 md:h-[60px]" />

            <ul className="hidden items-center lg:flex">
              {menu.map((item) => (
                <DesktopItem
                  key={item.label}
                  item={item}
                  pathname={pathname}
                  open={openMenu === item.label}
                  setOpen={(open) => setOpenMenu(open ? item.label : null)}
                />
              ))}
              <li className="pl-2 xl:pl-4">
                <Link
                  href={booking.href}
                  className={`block whitespace-nowrap rounded-full bg-primary px-4 py-2.5 text-[13px] font-bold text-white shadow-md shadow-primary/20 transition hover:bg-primary-dark motion-safe:hover:scale-105 xl:px-5 xl:text-sm ${focusRing}`}
                >
                  {booking.label}
                </Link>
              </li>
            </ul>

            <button
              type="button"
              aria-label="Open menu"
              aria-haspopup="dialog"
              onClick={openMobileMenu}
              className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-accent lg:hidden ${focusRing}`}
            >
              <Line d="M4 6h16M4 12h16M4 18h16" size={26} />
            </button>
          </div>
        </nav>
      </header>

      <dialog
        ref={mobileMenu}
        aria-label="Menu"
        onClose={closeMobileMenu}
        onClick={(event) => {
          // A click on the dialog itself is a click on the dark area around the panel.
          if (event.target === event.currentTarget) closeMobileMenu();
        }}
        className="m-0 ml-auto h-dvh max-h-none w-[85%] max-w-[340px] translate-x-0 overflow-hidden bg-white p-0 text-slate-900 shadow-2xl transition-transform duration-300 backdrop:bg-slate-900/50 starting:translate-x-full"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-2">
            <Logo className="h-12" onClick={closeMobileMenu} />
            <button
              type="button"
              aria-label="Close menu"
              onClick={closeMobileMenu}
              className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-slate-700 ${focusRing}`}
            >
              <Line d="M6 6l12 12M18 6 6 18" size={24} />
            </button>
          </div>

          <ul className="flex-1 space-y-1 overflow-y-auto overscroll-contain px-3 py-4">
            {menu.map((item) => (
              <MobileItem key={item.label} item={item} pathname={pathname} onNavigate={closeMobileMenu} />
            ))}
          </ul>

          <div className="space-y-3 border-t border-slate-100 p-4">
            <Link
              href={booking.href}
              onClick={closeMobileMenu}
              className={`block rounded-xl bg-primary py-3 text-center font-bold text-white hover:bg-primary-dark ${focusRing}`}
            >
              {booking.label}
            </Link>
            <p className="text-center text-sm text-slate-600">{clinic.hours}</p>
          </div>
        </div>
      </dialog>

      <FloatingButtons />
    </>
  );
}

function Logo({ className, onClick }: { className: string; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className={`shrink-0 rounded ${focusRing}`}>
      <Image src="/logo/safi-logo-navbar.svg" alt="Safi Eye Care, home page" width={2665} height={1134} loading="eager" className={`w-auto ${className}`} />
    </Link>
  );
}

function ContactBar() {
  const link = "flex items-center gap-2 whitespace-nowrap rounded transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";
  return (
    <div className="hidden bg-accent text-white md:block">
      <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs lg:px-6 lg:text-sm xl:px-8">
        <div className="flex items-center gap-5 lg:gap-7">
          <a href={clinic.phone.href} className={link}>
            <PhoneIcon size={15} />
            {clinic.phone.label}
          </a>
          <a href={clinic.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${clinic.whatsapp.label}`} className={link}>
            <BrandIcon name="whatsapp" size={15} />
            {clinic.whatsapp.label}
          </a>
          <span className="flex items-center gap-2 whitespace-nowrap">
            <Line d="M12 7v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z" size={15} />
            {clinic.hours}
          </span>
        </div>
        <div className="flex items-center gap-4">
          {clinic.socials.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className={link}>
              <BrandIcon name={social.icon} size={16} />
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

type DesktopItemProps = { item: MenuItem; pathname: string; open: boolean; setOpen: (open: boolean) => void };

/* Opens on mouse hover, or with the arrow button for touch and keyboard. Escape closes it. */
function DesktopItem({ item, pathname, open, setOpen }: DesktopItemProps) {
  const toggle = useRef<HTMLButtonElement>(null);
  const active = isActive(item, pathname);
  const text = `whitespace-nowrap rounded py-2 text-[13px] font-semibold transition-colors xl:text-sm ${focusRing} ${active || open ? "text-primary" : "text-slate-700 hover:text-primary"
    }`;
  const underline = (
    <span
      aria-hidden="true"
      className={`absolute inset-x-2 bottom-0 h-0.5 origin-left bg-primary transition-transform duration-300 xl:inset-x-3 ${active || open ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        }`}
    />
  );

  if (!item.children) {
    return (
      <li className="group relative px-2 xl:px-3">
        <Link href={item.href ?? "/"} aria-current={pathname === item.href ? "page" : undefined} className={`block ${text}`}>
          {item.label}
        </Link>
        {underline}
      </li>
    );
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key !== "Escape" || !open) return;
    setOpen(false);
    toggle.current?.focus();
  }

  const chevron = <Line d="m6 9 6 6 6-6" size={14} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />;

  return (
    <li
      className="group relative px-2 xl:px-3"
      onPointerEnter={(event) => event.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={onKeyDown}
    >
      <div className="flex items-center">
        {item.href && (
          <Link href={item.href} onClick={() => setOpen(false)} aria-current={pathname === item.href ? "page" : undefined} className={text}>
            {item.label}
          </Link>
        )}
        <button
          ref={toggle}
          type="button"
          aria-expanded={open}
          aria-label={item.href ? `${item.label} menu` : undefined}
          onClick={() => setOpen(!open)}
          className={`flex items-center gap-1 ${item.href ? "pl-1" : ""} ${text}`}
        >
          {!item.href && item.label}
          {chevron}
        </button>
      </div>
      {underline}

      {/* The top padding keeps the mouse inside the item on its way down to the list.
          About, the last menu, lines up on the right so it stays on the screen. */}
      <div
        className={`absolute ${item.href ? "left-0" : "right-0"} top-full w-[270px] pt-3 transition-all duration-200 ${open ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
          }`}
      >
        <ul className="max-h-[calc(100dvh-8rem)] overflow-y-auto rounded-2xl border border-slate-100 bg-white p-2 shadow-[0_40px_100px_-15px_rgba(15,23,42,0.25)]">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link
                href={child.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === child.href ? "page" : undefined}
                className="block rounded-xl px-4 py-1.5 text-[13px] font-semibold text-slate-800 transition-all hover:bg-slate-50 hover:pl-5 hover:text-primary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary aria-[current=page]:text-primary"
              >
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

type MobileItemProps = { item: MenuItem; pathname: string; onNavigate: () => void };

function MobileItem({ item, pathname, onNavigate }: MobileItemProps) {
  const row = `flex min-h-12 w-full items-center rounded-xl px-4 text-[15px] font-bold transition-colors ${focusRing}`;

  if (!item.children) {
    return (
      <li>
        <Link
          href={item.href ?? "/"}
          onClick={onNavigate}
          aria-current={pathname === item.href ? "page" : undefined}
          className={`${row} ${isActive(item, pathname) ? "bg-primary/5 text-primary" : "text-slate-800 hover:bg-slate-50"}`}
        >
          {item.label}
        </Link>
      </li>
    );
  }

  const links = item.href ? [{ label: `All ${item.label}`, href: item.href }, ...item.children] : item.children;

  return (
    <li>
      <details name="mobile-menu" className="group">
        <summary className={`${row} cursor-pointer list-none justify-between text-slate-800 hover:bg-slate-50 [&::-webkit-details-marker]:hidden`}>
          {item.label}
          <Line d="m6 9 6 6 6-6" size={18} className="text-slate-500 transition-transform group-open:rotate-180" />
        </summary>
        <ul className="ml-4 border-l-2 border-primary/20 pl-3">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={pathname === link.href ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-2 text-[15px] font-semibold text-slate-700 hover:text-primary aria-[current=page]:text-primary ${focusRing}`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </details>
    </li>
  );
}

function FloatingButtons() {
  const button =
    "flex h-13 w-13 items-center justify-center rounded-full text-white shadow-lg transition-transform motion-safe:hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
  return (
    <div className="fixed bottom-5 right-4 z-40 flex flex-col gap-3 md:right-6">
      <a href={clinic.whatsapp.href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className={`${button} bg-[#25D366]`}>
        <BrandIcon name="whatsapp" size={28} />
      </a>
      <a href={clinic.phone.href} aria-label="Call the clinic" className={`${button} bg-primary`}>
        <PhoneIcon size={24} />
      </a>
    </div>
  );
}

function isActive(item: MenuItem, pathname: string) {
  return pathname === item.href || (item.children?.some((child) => child.href === pathname) ?? false);
}

function Line({ d, size, className }: { d: string; size: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d={d} />
    </svg>
  );
}

function PhoneIcon({ size }: { size: number }) {
  return (
    <Line
      size={size}
      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
    />
  );
}

function BrandIcon({ name, size }: { name: IconName; size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={brandPaths[name]} />
    </svg>
  );
}

type IconName = keyof typeof brandPaths;

const brandPaths = {
  whatsapp: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z",
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  tiktok: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
  youtube: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z",
};
