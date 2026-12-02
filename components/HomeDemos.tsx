"use client";

import Link from "next/link";
import { useState } from "react";
import { DemoCard } from "@/components/DemoCard";
import { demos } from "@/lib/demos";
import { whatsappLink } from "@/lib/site";

const PER_PAGE = 9;

export function HomeDemos() {
  const [shown, setShown] = useState(PER_PAGE);

  return (
    <>
      <div className="work-grid" id="demosGrid">
        {demos.slice(0, shown).map((demo, index) => (
          <DemoCard key={demo.slug} demo={demo} index={index} />
        ))}
      </div>
      <div className="demos-more-wrap">
        {shown < demos.length && (
          <button className="btn btn-glass" type="button" onClick={() => setShown((count) => count + PER_PAGE)}>
            Show More Demos
          </button>
        )}
        <Link className="btn btn-glass" href="/demos/" style={{ marginLeft: 10 }}>
          View All Demos →
        </Link>
      </div>
      <p className="work-note reveal">
        Like what you see? Your business could be next —{" "}
        <a
          href={whatsappLink("Hi Tushar! I saw your demo websites and I'm interested. Can we talk?")}
          target="_blank"
          rel="noopener noreferrer"
        >
          message me on WhatsApp
        </a>
        .
      </p>
      <p className="cursive-note center reveal">go on — open one, imagine your logo on it ✦</p>
    </>
  );
}
