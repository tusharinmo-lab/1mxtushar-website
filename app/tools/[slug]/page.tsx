import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { ToolIcon } from "@/components/ToolIcon";
import { ToolIllustration } from "@/components/ToolIllustration";
import { ToolWorkspace } from "@/components/ToolWorkspace";
import { site } from "@/lib/site";
import { getToolBySlug, tools, toolUrl } from "@/lib/tools";

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) return {};
  return {
    title: `${tool.name} — Free Online ${tool.category.replace(" Tools", "")} Tool`,
    description: `${tool.description} Free, fast, browser-based ${tool.name} with no signup or watermark by Tushar Sharma.`,
    keywords: [
      tool.name.toLowerCase(),
      `${tool.name.toLowerCase()} online`,
      `free ${tool.name.toLowerCase()}`,
      tool.category.toLowerCase(),
      "online tools india",
      "1mxtushar",
    ],
    alternates: { canonical: toolUrl(tool.slug) },
    openGraph: {
      title: `${tool.name} · Free Online Tool`,
      description: tool.description,
      url: `${site.url}${toolUrl(tool.slug)}`,
    },
  };
}

export default async function ToolDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);
  if (!tool) notFound();

  const related = tools.filter((t) => t.category === tool.category && t.slug !== tool.slug).slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
          { "@type": "ListItem", position: 2, name: "Tools", item: `${site.url}/tools/` },
          { "@type": "ListItem", position: 3, name: tool.name, item: `${site.url}${toolUrl(tool.slug)}` },
        ],
      },
      {
        "@type": "SoftwareApplication",
        name: tool.name,
        applicationCategory: tool.category,
        operatingSystem: "Any (Web Browser)",
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        description: tool.description,
        url: `${site.url}${toolUrl(tool.slug)}`,
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `Is ${tool.name} free to use?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `Yes, ${tool.name} on 1mxtushar.online is 100% free with no login or daily limit.`,
            },
          },
          {
            "@type": "Question",
            name: `Are my files safe when using ${tool.name}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${tool.name} runs directly inside your browser so your files and data stay private on your device.`,
            },
          },
        ],
      },
    ],
  };

  return (
    <main id="top">
      <JsonLd data={schema} />
      <section className="skills-hero">
        <div className="container">
          <p className="crumb">
            <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / {tool.name}
          </p>
          <div className="tool-hero-icon">
            <ToolIcon category={tool.category} />
          </div>
          <span className="kicker">{tool.category}</span>
          <h1>
            {tool.name}
            <span className="dot">.</span>
          </h1>
          <p className="skills-sub">{tool.description}</p>
        </div>
      </section>

      <section className="demos-all-section">
        <div className="container">
          <div className="tool-workspace-card">
            <ToolWorkspace tool={tool} />
          </div>

          <div className="tool-seo-box">
            <h2>About {tool.name}</h2>
            <p>
              <strong>{tool.name}</strong> is part of the free {tool.category} suite on 1mxtushar.online.{" "}
              {tool.description} Everything runs locally in your web browser for instant results and complete privacy — no signup, no watermarks.
            </p>
          </div>

          {related.length > 0 && (
            <div className="tool-related">
              <h2>More in {tool.category}</h2>
              <div className="tools-grid">
                {related.map((r) => (
                  <Link key={r.slug} href={toolUrl(r.slug)} className="tool-card">
                    <ToolIllustration tool={r} />
                    <div className="tool-card-body">
                      <span className="tool-cat-badge">{r.category}</span>
                      <h3>{r.name}</h3>
                      <p>{r.description}</p>
                      <span className="tool-open">Open Tool →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
