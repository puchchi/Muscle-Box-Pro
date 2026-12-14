import OfficeSeoPageView from "@/components/marketing/officeSeoPage";
import { OFFICE_SEO_HUB } from "@shared/seo/officePages";
import { officeSeoMetadata } from "@shared/seo/officeMetadata";

export const metadata = officeSeoMetadata(OFFICE_SEO_HUB);

export default function Page() {
  return <OfficeSeoPageView page={OFFICE_SEO_HUB} />;
}
