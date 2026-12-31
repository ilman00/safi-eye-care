import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TreatmentPage from "@/components/site/treatments/TreatmentPage";
import { getTreatmentPage, treatmentPages } from "@/components/site/treatments/treatmentPages";

/* Wait for the whole page before showing it, so no loading placeholder is needed. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(treatmentPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getTreatmentPage(slug);
  return page ? { title: page.meta.title, description: page.meta.description } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const page = getTreatmentPage(slug);
  if (!page) notFound();
  return <TreatmentPage page={page} />;
}
