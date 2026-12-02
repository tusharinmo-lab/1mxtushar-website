import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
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
    title: `${tool.name} — Free Online Tool`,
    description: `${tool.description} Free browser-based ${tool.category.toLowerCase()} utility by Tushar Sharma.`,
    alternates: { canonical: toolUrl(tool.slug) },
    openGraph: {
      title: `${tool.name} · Tushar Sharma Tools`,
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
    "@type": "SoftwareApplication",
    name: tool.name,
    applicationCategory: tool.category,
    operatingSystem: "Any (Web Browser)",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: tool.description,
    url: `${site.url}${toolUrl(tool.slug)}`,
  };

  return (
    <main id="top">
      <JsonLd data={schema} />
      <section className="skills-hero">
        <div className="container">
          <p className="crumb">
            <Link href="/">Home</Link> / <Link href="/tools/">Tools</Link> / {tool.name}
          </p>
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

          {related.length > 0 && (
            <div className="tool-related">
              <h2>More in {tool.category}</h2>
              <div className="tools-grid">
                {related.map((r) => (
                  <Link key={r.slug} href={toolUrl(r.slug)} className="tool-card">
                    <span className="tool-cat-badge">{r.category}</span>
                    <h3>{r.name}</h3>
                    <p>{r.description}</p>
                    <span className="tool-open">Open Tool →</span>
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
