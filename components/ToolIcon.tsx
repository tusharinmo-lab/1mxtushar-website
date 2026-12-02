import type { CSSProperties } from "react";

const CATEGORY_STYLE: Record<string, { color: string; short: string }> = {
  "Image Tools": { color: "#0284c7", short: "IMG" },
  "PDF Tools": { color: "#e11d48", short: "PDF" },
  "Word, Excel & Document Tools": { color: "#2563eb", short: "DOC" },
  "Calculator Tools": { color: "#d97706", short: "CALC" },
  "Developer Tools": { color: "#7c3aed", short: "DEV" },
  "Text & Writing Tools": { color: "#0d9488", short: "TXT" },
  "SEO & Marketing Tools": { color: "#16a34a", short: "SEO" },
  "Everyday Utility Tools": { color: "#ea580c", short: "UTIL" },
  "Video Tools": { color: "#db2777", short: "VID" },
  "Audio Tools": { color: "#9333ea", short: "AUD" },
  "AI-Powered Tools": { color: "#0891b2", short: "AI" },
  "Education & Student Tools": { color: "#4f46e5", short: "EDU" },
  "India-Specific Tools": { color: "#f59e0b", short: "IN" },
};

function CategoryGlyph({ category }: { category: string }) {
  switch (category) {
    case "Image Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.5" cy="9.5" r="1.5" />
          <path d="m21 15-5-5L5 20" />
        </svg>
      );
    case "PDF Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
          <path d="M14 2v6h6M8 13h8M8 17h5" />
        </svg>
      );
    case "Word, Excel & Document Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M3 15h18M9 3v18" />
        </svg>
      );
    case "Calculator Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="2.5" width="16" height="19" rx="2.5" />
          <path d="M8 6.5h8M8 11.5h2M14 11.5h2M8 15.5h2M14 15.5h2M8 18.5h8" />
        </svg>
      );
    case "Developer Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m8 17-5-5 5-5M16 7l5 5-5 5M13.5 4l-3 16" />
        </svg>
      );
    case "Text & Writing Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 7V4h16v3M9 20h6M12 4v16" />
        </svg>
      );
    case "SEO & Marketing Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3v18h18" />
          <path d="m7 14 4-4 4 3 5-6" />
        </svg>
      );
    case "Everyday Utility Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <path d="M14 17h7M17.5 14v7" />
        </svg>
      );
    case "Video Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2.5" y="5.5" width="13.5" height="13" rx="2" />
          <path d="m16 10 5.5-3v10L16 14v-4Z" />
        </svg>
      );
    case "Audio Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 18V5l12-2v13" />
          <circle cx="6" cy="18" r="3" />
          <circle cx="18" cy="16" r="3" />
        </svg>
      );
    case "AI-Powered Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
          <circle cx="12" cy="12" r="4" />
        </svg>
      );
    case "Education & Student Tools":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M8 9h8M8 13h5l4 5M13 9c0 2.5-2 4-5 4" />
        </svg>
      );
  }
}

export function ToolIcon({ category, size = "md" }: { category: string; size?: "sm" | "md" }) {
  const meta = CATEGORY_STYLE[category] || { color: "#f59e0b", short: "TOOL" };
  return (
    <span
      className={`tool-icon-badge ${size}`}
      style={{ ["--tool-color" as string]: meta.color } as CSSProperties}
      aria-hidden="true"
    >
      <CategoryGlyph category={category} />
    </span>
  );
}
