import type { Metadata } from "next";
import { AllDemos } from "@/components/AllDemos";
import { JsonLd } from "@/components/JsonLd";
import { demoCount } from "@/lib/demos";
import { demoListSchema } from "@/lib/schema";
import { site } from "@/lib/site";

const title = "Demo Websites for Local Businesses";
const description = `Browse ${demoCount} hand-crafted demo websites by Tushar Sharma — cafés, salons, clinics, gyms, stores, creators and more. Based in Noida, built for businesses across India.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/demos/" },
  openGraph: {
    title: `${title} · Tushar Sharma`,
    description,
    url: `${site.url}/demos/`,
  },
};

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "Demos", item: `${site.url}/demos/` },
  ],
};

export default function DemosPage() {
  return (
    <main id="top">
      <JsonLd data={crumbs} />
      <JsonLd data={demoListSchema} />
      <AllDemos />
    </main>
  );
}
