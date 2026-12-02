import type { Metadata } from "next";
import { AllTools } from "@/components/AllTools";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { toolCategories, toolCount } from "@/lib/tools";

const title = `Free Online Tools (${toolCount}+ Utilities)`;
const description = `Use ${toolCount}+ free online tools built by Tushar Sharma — Image, PDF, Document, Calculator, Developer, Text, SEO, Video, Audio, AI, Student & India-specific utilities.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/tools/" },
  openGraph: {
    title: `${title} · Tushar Sharma`,
    description,
    url: `${site.url}/tools/`,
  },
};

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: `Tools (${toolCategories.length} Categories)`, item: `${site.url}/tools/` },
  ],
};

export default function ToolsPage() {
  return (
    <main id="top">
      <JsonLd data={crumbs} />
      <AllTools />
    </main>
  );
}
