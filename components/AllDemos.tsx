"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DemoCard } from "@/components/DemoCard";
import { demoCount, demos, nicheCount } from "@/lib/demos";
import { whatsappLink } from "@/lib/site";

export function AllDemos() {
  const [query, setQuery] = useState("");
  const [niche, setNiche] = useState("All");

  const niches = useMemo(() => {
    const counts = new Map<string, number>();
    demos.forEach((demo) => counts.set(demo.niche, (counts.get(demo.niche) || 0) + 1));
    return [...counts.entries()].sort((a, b) => b[1] - a[1]);
  }, []);

  const visible = demos.filter((demo) => {
    if (niche !== "All" && demo.niche !== niche) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return `${demo.name} ${demo.niche} ${demo.city} ${demo.tagline}`.toLowerCase().includes(q);
  });

  return (
    <>
      <section className="skills-hero">
        <div className="container">
          <p className="crumb">
            <Link href="/">Home</Link> / Demos
          </p>
          <span className="kicker reveal">My work</span>
          <h1 className="reveal" style={{ ["--d" as string]: "0.08s" }}>
            Demos<span className="dot">.</span>
          </h1>
          <p className="skills-sub reveal" style={{ ["--d" as string]: "0.16s" }}>
            <span className="demo-count">{demoCount}</span> hand-crafted demo websites across {nicheCount} niches — each one designed for a real business. Search yours, open it, and imagine your logo on it.
          </p>
          <div className="demos-toolbar reveal">
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search demos — try 'salon', 'cafe', 'gym'…"
              aria-label="Search demos"
              autoComplete="off"
            />
          </div>
          <div className="niche-pills reveal" aria-label="Filter by business type">
            <button className={`niche-pill${niche === "All" ? " active" : ""}`} type="button" onClick={() => setNiche("All")}>
              All ({demos.length})
            </button>
            {niches.map(([name, count]) => (
              <button
                key={name}
                className={`niche-pill${niche === name ? " active" : ""}`}
                type="button"
                onClick={() => setNiche(name)}
              >
                {name} ({count})
              </button>
            ))}
          </div>
        </div>
      </section>
      <section className="demos-all-section">
        <div className="container">
          <p className="demos-result-line">
            Showing <b>{visible.length}</b> of <b>{demos.length}</b> demos
            {niche !== "All" && (
              <>
                {" "}
                in <b>{niche}</b>
              </>
            )}
            {query.trim() && (
              <>
                {" "}
                matching &quot;<b>{query.trim()}</b>&quot;
              </>
            )}
          </p>
          <div className="work-grid" id="allDemosGrid">
            {visible.length ? (
              visible.map((demo, index) => <DemoCard key={demo.slug} demo={demo} index={index} />)
            ) : (
              <p style={{ color: "var(--muted)", gridColumn: "1 / -1", textAlign: "center", padding: "40px 0" }}>
                No demos match that search — try another word.
              </p>
            )}
          </div>
          <p className="cursive-note center">go on — open one, imagine your logo on it ✦</p>
          <div className="skills-cta reveal">
            <h2>
              Like what you see<span className="dot">?</span>
            </h2>
            <p>Your business could look this good too — message me on WhatsApp and I&apos;ll craft a free demo for you.</p>
            <a
              className="btn btn-solid"
              href={whatsappLink("Hi Tushar! I saw your demos and I want a website for my business.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp Me
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
