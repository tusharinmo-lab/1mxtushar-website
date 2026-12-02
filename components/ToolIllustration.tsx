import type { ToolItem } from "@/lib/tools";

function extractFlow(name: string): [string, string] | null {
  const m = name.match(/^([A-Za-z0-9.+]+)\s+to\s+([A-Za-z0-9.+]+)$/i);
  if (m) return [m[1].toUpperCase(), m[2].toUpperCase()];
  return null;
}

const CAT_ACCENT: Record<string, string> = {
  "Image Tools": "#0284c7",
  "PDF Tools": "#e11d48",
  "Word, Excel & Document Tools": "#2563eb",
  "Calculator Tools": "#d97706",
  "Developer Tools": "#7c3aed",
  "Text & Writing Tools": "#0d9488",
  "SEO & Marketing Tools": "#16a34a",
  "Everyday Utility Tools": "#ea580c",
  "Video Tools": "#db2777",
  "Audio Tools": "#9333ea",
  "AI-Powered Tools": "#0891b2",
  "Education & Student Tools": "#4f46e5",
  "India-Specific Tools": "#f59e0b",
};

export function ToolIllustration({ tool }: { tool: ToolItem }) {
  const accent = CAT_ACCENT[tool.category] || "#f59e0b";
  const flow = extractFlow(tool.name);
  const lower = tool.name.toLowerCase();

  // 1. "X to Y" conversion visual (Image to PDF, PDF to Word, JPG to PNG, CSV to JSON, etc.)
  if (flow) {
    const [from, to] = flow;
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-flow">
          <div className="thumb-doc">
            <span className="thumb-doc-corner" />
            <b>{from.slice(0, 6)}</b>
          </div>
          <span className="thumb-arrow">→</span>
          <div className="thumb-doc target">
            <span className="thumb-doc-corner" />
            <b>{to.slice(0, 6)}</b>
          </div>
        </div>
      </div>
    );
  }

  // 2. Merge / Joiner visual
  if (lower.includes("merge") || lower.includes("joiner") || lower.includes("collage")) {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-flow">
          <div className="thumb-mini-stack">
            <div className="thumb-doc sm"><b>1</b></div>
            <span className="thumb-plus">+</span>
            <div className="thumb-doc sm"><b>2</b></div>
          </div>
          <span className="thumb-arrow">→</span>
          <div className="thumb-doc target"><b>ALL</b></div>
        </div>
      </div>
    );
  }

  // 3. Split / Extract / Remove pages visual
  if (lower.includes("split") || lower.includes("extract") || lower.includes("remove pdf") || lower.includes("cutter") || lower.includes("trimmer")) {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-flow">
          <div className="thumb-doc"><b>1–5</b></div>
          <span className="thumb-arrow">→</span>
          <div className="thumb-mini-stack">
            <div className="thumb-doc sm target"><b>1</b></div>
            <div className="thumb-doc sm target"><b>2</b></div>
          </div>
        </div>
      </div>
    );
  }

  // 4. Compress / Under X KB visual
  if (lower.includes("compress") || lower.includes("under ")) {
    const targetKb = lower.match(/under\s+(\d+kb)/i)?.[1]?.toUpperCase() || "SMALL";
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-flow">
          <div className="thumb-pill-box">2.4 MB</div>
          <span className="thumb-arrow">→</span>
          <div className="thumb-pill-box target">{targetKb} ✓</div>
        </div>
      </div>
    );
  }

  // 5. Passport / PAN / SSC / UPSC / RRB / Profile / Signature photo visual
  if (lower.includes("passport") || lower.includes("pan card") || lower.includes("ssc") || lower.includes("upsc") || lower.includes("railway") || lower.includes("signature") || lower.includes("profile")) {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-passport">
          <div className="thumb-photo-frame">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="8.5" r="3.5" />
              <path d="M5.5 19.5c0-3.5 3-5.5 6.5-5.5s6.5 2 6.5 5.5" />
            </svg>
          </div>
          <div className="thumb-dims">
            <b>{lower.includes("signature") ? "140×60" : "3.5×4.5"}</b>
            <span>{lower.includes("signature") ? "SIGN" : "PHOTO"}</span>
          </div>
        </div>
      </div>
    );
  }

  // 6. QR / UPI QR / Barcode visual
  if (lower.includes("qr") || lower.includes("barcode")) {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-qr-box">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <path d="M14 14h3v3h-3zM19 14h2v2M14 19h2v2M18 18h3v3" />
          </svg>
          {lower.includes("upi") && <span className="thumb-tag">UPI ₹</span>}
        </div>
      </div>
    );
  }

  // 7. Calculator / Finance / GST / EMI / SIP visual
  if (tool.engine === "calc") {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-calc">
          <div className="thumb-calc-screen">
            <span>{lower.includes("gst") ? "₹ + 18%" : lower.includes("emi") ? "EMI / mo" : lower.includes("bmi") ? "kg / m²" : "123.45"}</span>
            <b>=</b>
          </div>
          <div className="thumb-calc-keys">
            <i /><i /><i /><i />
          </div>
        </div>
      </div>
    );
  }

  // 8. Developer / Code / JSON / SEO visual
  if (tool.engine === "dev") {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-code">
          <div className="thumb-code-dots"><i /><i /><i /></div>
          <code>{lower.includes("json") ? '{ "ok": true }' : lower.includes("jwt") ? "eyJ.eyJ.sig" : lower.includes("youtube") ? "▶ HD Thumb" : "<meta />"}</code>
        </div>
      </div>
    );
  }

  // 9. Audio / Video / Media visual
  if (tool.engine === "media") {
    return (
      <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
        <div className="thumb-wave">
          <span style={{ height: "35%" }} />
          <span style={{ height: "75%" }} />
          <span style={{ height: "50%" }} />
          <span style={{ height: "90%" }} />
          <span style={{ height: "60%" }} />
          <span style={{ height: "80%" }} />
          <span style={{ height: "40%" }} />
        </div>
      </div>
    );
  }

  // 10. AI / Text / Writing visual
  return (
    <div className="tool-thumb" style={{ ["--thumb-accent" as string]: accent }} aria-hidden="true">
      <div className="thumb-text-preview">
        <span className="line lg" />
        <span className="line md" />
        <span className="line sm" />
        {tool.engine === "ai" && <b className="thumb-ai-chip">AI ✦</b>}
      </div>
    </div>
  );
}
