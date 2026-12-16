import { notFound } from "next/navigation";
import OfficeSeoPageView from "@/components/marketing/officeSeoPage";
import { OFFICE_MARKET_PAGES, officeSeoPage } from "@shared/seo/officePages";
import { officeSeoMetadata } from "@shared/seo/officeMetadata";

type Props = { params: Promise<{ market: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return OFFICE_MARKET_PAGES.map((page) => ({ market: page.slug }));
}

export async function generateMetadata({ params }: Props) {
  const page = officeSeoPage((await params).market);
  if (!page) notFound();
  return officeSeoMetadata(page);
}

export default async function Page({ params }: Props) {
  const page = officeSeoPage((await params).market);
  if (!page) notFound();
  return <OfficeSeoPageView page={page} />;
}
