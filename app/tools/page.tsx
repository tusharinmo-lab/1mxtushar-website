import type { Metadata } from "next";
import { AllTools } from "@/components/AllTools";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";
import { toolCategories, toolCount, tools, toolUrl } from "@/lib/tools";

const title = `Free Online Tools — ${toolCount}+ Image, PDF, Dev, AI & India Utilities`;
const description = `Use ${toolCount}+ free, privacy-first online tools by Tushar Sharma — Image to PDF, Merge PDF, GST & EMI Calculators, JSON Formatter, Passport Photo Maker, UPI QR & AI tools.`;

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "free online tools",
    "image to pdf",
    "merge pdf online",
    "gst calculator india",
    "json formatter",
    "passport size photo maker",
    "upi qr generator",
    "photo under 20kb",
    "1mxtushar tools",
  ],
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

const toolsCatalogSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: title,
  description,
  url: `${site.url}/tools/`,
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: tools.length,
    itemListElement: tools.slice(0, 30).map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${site.url}${toolUrl(tool.slug)}`,
    })),
  },
};

export default function ToolsPage() {
  return (
    <main id="top">
      <JsonLd data={crumbs} />
      <JsonLd data={toolsCatalogSchema} />
      <AllTools />
    </main>
  );
}
