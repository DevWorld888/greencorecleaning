import type { Metadata } from "next";
import { AreasByRegion } from "@/components/areas/AreasByRegion";
import { AreasIntro } from "@/components/areas/AreasIntro";
import { AreasServices } from "@/components/areas/AreasServices";
import { CtaBand } from "@/components/layout/CtaBand";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/structured-data";

// Hub for local SEO: lists every serviced suburb and, later, links to each
// suburb's own page. It doesn't target "cleaning services Hobart" (that's the
// homepage's keyword), so the two pages don't compete.
export const metadata: Metadata = {
  title: "Cleaning Service Areas in Greater Hobart",
  description:
    "See the Hobart suburbs we clean, from Sandy Bay and Battery Point to Kingston and the Eastern Shore. Nearby? Ask us and get a free, no-obligation quote.",
  alternates: { canonical: "/service-areas" },
};

export default function ServiceAreasPage() {
  return (
    <main className="flex-1">
      <JsonLd data={breadcrumbJsonLd([{ name: "Service Areas", path: "/service-areas" }])} />
      <AreasIntro />
      <AreasByRegion />
      <AreasServices />
      <CtaBand
        heading="Get a quote for your suburb"
        text="Tell us about your property and where it is, and we'll send you a free, tailored quote. There's no obligation to book."
      />
    </main>
  );
}
