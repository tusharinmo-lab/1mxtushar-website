"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ToolIllustration } from "@/components/ToolIllustration";
import { toolCategories, toolCount, tools, toolUrl } from "@/lib/tools";

export function AllTools() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cat = params.get("category");
    if (cat && (toolCategories as readonly string[]).includes(cat)) {
      setCategory(cat);
    }
  }, []);

  const counts = useMemo(() => {
    const map = new Map<string, number>();
    tools.forEach((t) => map.set(t.category, (map.get(t.category) || 0) + 1));
    return map;
  }, []);

  const visible = tools.filter((t) => {
    if (category !== "All" && t.category !== category) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${t.name} ${t.category} ${t.description}`.toLowerCase().includes(q);
  });

  return (
    <>
      <section className="skills-hero">
        <div className="container">
          <p className="crumb">
            <Link href="/">Home</Link> / Tools
          </p>
          <span className="kicker">Free Online Suite</span>
          <h1>
            All Tools<span className="dot">.</span>
          </h1>
          <p className="skills-sub">
            <span className="demo-count">{toolCount}</span> fast, privacy-first online tools across {toolCategories.length} categories — Image, PDF, Calculators, Developer, SEO, AI, Video, Audio, Student &amp; India-specific utilities.
          </p>
          <div className="demos-toolbar">
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools — try 'PDF', 'GST', 'JSON', 'Passport', 'QR'…"
              aria-label="Search tools"
              autoComplete="off"
            />
          </div>
          <div className="niche-pills" aria-label="Filter by tool category">
            <button
              type="button"
              className={`niche-pill${category === "All" ? " active" : ""}`}
              onClick={() => setCategory("All")}
            >
              All ({tools.length})
            </button>
            {toolCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`niche-pill${category === cat ? " active" : ""}`}
                onClick={() => setCategory(cat)}
              >
                {cat} ({counts.get(cat) || 0})
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="demos-all-section">
        <div className="container">
          <p className="demos-result-line" aria-live="polite">
            Showing <b>{visible.length}</b> of {tools.length} tools{category !== "All" ? ` in ${category}` : ""}
          </p>
          <div className="tools-grid">
            {visible.map((tool) => (
              <Link key={tool.slug} href={toolUrl(tool.slug)} className="tool-card">
                <ToolIllustration tool={tool} />
                <div className="tool-card-body">
                  <span className="tool-cat-badge">{tool.category}</span>
                  <h2>{tool.name}</h2>
                  <p>{tool.description}</p>
                  <span className="tool-open">Open Tool →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
