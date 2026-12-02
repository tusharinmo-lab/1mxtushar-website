"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

const projectTypes = [
  "Mobile App",
  "AI Automation",
  "Video / Calling App",
  "CRM / Software",
  "Game / Interactive",
  "Business Website",
];

export function QuickBriefCard() {
  const [selectedType, setSelectedType] = useState(projectTypes[0]);
  const [business, setBusiness] = useState("");
  const [city, setCity] = useState("");

  const cleanBiz = business.trim();
  const cleanCity = city.trim();
  const message = cleanBiz || cleanCity
    ? `Hi Tushar! I need a ${selectedType}${cleanBiz ? ` for ${cleanBiz}` : ""}${cleanCity ? ` in ${cleanCity}` : ""}. Can you share a demo concept and quote?`
    : `Hi Tushar! I'm interested in a ${selectedType}. Can you share a free demo concept?`;

  return (
    <div className="brief-card reveal" style={{ ["--d" as string]: "0.15s" }}>
      <div className="brief-status">
        <span className="brief-dot" aria-hidden="true" />
        <span>Available for new projects · Replies fast</span>
      </div>
      <h3 className="brief-title">Get a Free Demo Concept</h3>
      <p className="brief-sub">Pick what you need and send your business details in one tap.</p>

      <div className="brief-pills" role="group" aria-label="Project type">
        {projectTypes.map((type) => (
          <button
            key={type}
            type="button"
            className={`brief-pill${selectedType === type ? " active" : ""}`}
            onClick={() => setSelectedType(type)}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="brief-fields">
        <input
          type="text"
          value={business}
          onChange={(e) => setBusiness(e.target.value)}
          placeholder="Your business name (e.g. Brewtilla Cafe)"
          aria-label="Your business name"
        />
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Your city (e.g. Noida / Delhi)"
          aria-label="Your city"
        />
      </div>

      <a className="btn btn-solid brief-submit" href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        Send Brief on WhatsApp →
      </a>

      <div className="brief-steps" aria-label="How it works">
        <div>
          <b>01</b>
          <span>Free Demo</span>
        </div>
        <div>
          <b>02</b>
          <span>Custom Build</span>
        </div>
        <div>
          <b>03</b>
          <span>Live in 7 Days</span>
        </div>
      </div>
    </div>
  );
}
