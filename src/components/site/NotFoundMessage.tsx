import Link from "next/link";
import { booking } from "@/lib/clinic";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const button = `inline-flex min-h-13 w-full items-center justify-center rounded-xl px-8 text-base font-bold transition-colors sm:w-auto ${focusRing}`;

const links = [
  { label: "Treatments", href: "/treatments" },
  { label: "Technology", href: "/technology" },
  { label: "About the Doctor", href: "/doctor" },
  { label: "Contact Us", href: "/contact" },
];

/* The "page not found" message, without navbar and footer. Two files show it:
   src/app/not-found.tsx and src/app/(site)/not-found.tsx. */
export default function NotFoundMessage() {
  return (
    <main className="flex flex-1 items-center bg-white px-4 py-16 text-center md:px-6 md:py-24">
      <div className="mx-auto max-w-2xl">
        <p className="sr-only">Error 404</p>
        <div aria-hidden="true" className="flex items-center justify-center gap-2 text-[7rem] font-extrabold leading-none text-accent md:gap-4 md:text-[10rem]">
          4
          <Eye />
          4
        </div>
        <h1 className="mt-8 text-balance text-3xl font-extrabold tracking-tight text-accent md:text-5xl">We Can&apos;t See That Page</h1>
        <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-700">
          The address may be wrong, or the page may have moved. Go back to the home page, or book an appointment if that is what you came for.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <Link href="/" className={`${button} bg-primary text-white hover:bg-primary-dark`}>
            Go to Home Page
          </Link>
          <Link href={booking.href} className={`${button} border-2 border-accent text-accent hover:bg-accent hover:text-white`}>
            {booking.label}
          </Link>
        </div>
        <nav aria-label="Helpful pages" className="mt-10 border-t border-slate-200 pt-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={`inline-block rounded py-1.5 font-semibold text-accent underline underline-offset-4 hover:text-primary ${focusRing}`}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}

/* The zero of 404, drawn as an eye. */
function Eye() {
  return (
    <svg viewBox="0 0 160 160" className="h-[5.5rem] w-[5.5rem] md:h-32 md:w-32">
      <circle cx="80" cy="80" r="70" className="fill-white stroke-accent" strokeWidth="16" />
      <circle cx="80" cy="80" r="40" className="fill-primary" />
      <circle cx="80" cy="80" r="19" className="fill-slate-900" />
      <circle cx="93" cy="66" r="9" className="fill-white" />
    </svg>
  );
}
