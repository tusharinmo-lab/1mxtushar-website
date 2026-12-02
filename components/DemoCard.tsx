import type { CSSProperties } from "react";
import type { Demo } from "@/lib/demos";
import { demoUrl } from "@/lib/demos";

function Pin() {
  return (
    <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function DemoCard({ demo, index }: { demo: Demo; index: number }) {
  return (
    <article className="demo-card">
      <div className={`demo-thumb t${index % 6}`}>
        <span className="thumb-initial">{demo.name.charAt(0)}</span>
        <img
          src={`/assets/images/demos/${demo.slug}.jpg`}
          alt={`${demo.name} — ${demo.niche.toLowerCase()} website demo in ${demo.city}`}
          loading="lazy"
          onError={(event) => event.currentTarget.remove()}
        />
        <span className="cat-pill">{demo.niche}</span>
      </div>
      <div className="demo-body">
        <h3>{demo.name}</h3>
        <p className="loc">
          <Pin />
          {demo.city}
        </p>
        <p className="desc">{demo.tagline}</p>
        <a className="btn btn-glass btn-sm" href={demoUrl(demo.slug)} target="_blank" rel="noopener noreferrer">
          View {demo.name}
        </a>
      </div>
    </article>
  );
}
