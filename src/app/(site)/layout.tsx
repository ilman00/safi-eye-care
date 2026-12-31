import type { ReactNode } from "react";
import Footer from "@/components/site/Footer";
import Navbar from "@/components/site/Navbar";

/* Every page inside the (site) folder gets the navbar and footer from here.
   The admin panel lives outside (site), so it will not show them. */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
