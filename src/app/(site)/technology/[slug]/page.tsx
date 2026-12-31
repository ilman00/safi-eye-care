import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MachinePage from "@/components/site/technology/MachinePage";
import { technologies } from "@/components/site/technology/technologyData";

/* Wait for the whole page before showing it, so no loading placeholder is needed. */
export const instant = false;

type Props = { params: Promise<{ slug: string }> };

/* Every machine in technologyData.ts gets a page. */
export function generateStaticParams() {
  return technologies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const technology = technologies.find((item) => item.slug === slug);
  return technology ? { title: `${technology.name} | Safi Eye Care`, description: technology.text } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const technology = technologies.find((item) => item.slug === slug);
  if (!technology) notFound();
  return <MachinePage technology={technology} />;
}
