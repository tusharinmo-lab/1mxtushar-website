"use client";

import { useState } from "react";
import type { ToolItem } from "@/lib/tools";

export function AiTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [input, setInput] = useState("Full-stack web and mobile app development for local businesses in Noida");
  const [brandName, setBrandName] = useState("TS");
  const [apiKey, setApiKey] = useState("");
  const [output, setOutput] = useState("");
  const [svgLogo, setSvgLogo] = useState("");
  const [loading, setLoading] = useState(false);

  async function runAi() {
    setLoading(true);
    setOutput("");
    try {
      if (mode === "logo-gen") {
        const initials = (brandName.trim() || "TS").slice(0, 3).toUpperCase();
        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#7c3aed"/></linearGradient></defs><rect width="240" height="240" rx="52" fill="#0f172a"/><rect x="10" y="10" width="220" height="220" rx="44" fill="none" stroke="url(#g)" stroke-width="6"/><text x="120" y="142" text-anchor="middle" font-family="sans-serif" font-weight="800" font-size="86" fill="#f8fafc">${initials}</text></svg>`;
        setSvgLogo(`data:image/svg+xml;utf8,${encodeURIComponent(svg)}`);
        setOutput("Generated crisp vector SVG monogram logo.");
        setLoading(false);
        return;
      }

      if (apiKey.trim()) {
        const res = await fetch("https://api.openai.com/v1/chat/completions", {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey.trim()}` },
          body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: `${tool.name}: ${input}` }],
          }),
        });
        const data = await res.json();
        const text = data?.choices?.[0]?.message?.content;
        if (text) {
          setOutput(text);
          setLoading(false);
          return;
        }
      }

      // Smart offline deterministic generators when no API key is supplied
      const topic = input.trim() || "your business";
      const slugWord = topic.toLowerCase().replace(/[^a-z0-9]+/g, "");
      if (mode === "summarize") {
        const sents = topic.split(/[.!?]+/).map((s) => s.trim()).filter(Boolean);
        setOutput(`Key Summary:\n${sents.slice(0, 3).map((s) => `• ${s}`).join("\n")}`);
      } else if (mode === "grammar") {
        const fixed = topic.replace(/\s+/g, " ").replace(/(^\w|\.\s+\w)/g, (m) => m.toUpperCase());
        setOutput(fixed.endsWith(".") ? fixed : `${fixed}.`);
      } else if (mode === "hashtags") {
        const words = topic.toLowerCase().match(/[a-z0-9]{3,}/g) || ["business", "tech"];
        const tags = [...new Set(words.slice(0, 8).map((w) => `#${w}`)), "#india", "#startup", "#digital", "#growth"];
        setOutput(tags.join(" "));
      } else if (mode === "yt-title") {
        setOutput(`1. How ${topic} Works in 2026 (Complete Guide)\n2. 5 Mistakes to Avoid in ${topic}\n3. Why ${topic} Changes Everything — Full Breakdown`);
      } else if (mode === "yt-tags") {
        setOutput(`${topic}, ${slugWord}, ${topic} tutorial, ${topic} 2026, best ${topic} india`);
      } else if (mode === "yt-desc") {
        setOutput(`${topic}\n\nIn this video, we break down ${topic} step-by-step.\n\nChapters:\n00:00 Intro\n01:30 Overview\n04:00 Live Demo\n\nContact: https://1mxtushar.online/`);
      } else if (mode === "email") {
        setOutput(`Subject: Quick idea for ${topic}\n\nHi there,\n\nI noticed your work around ${topic} and put together a quick concept that can help you get more customers and automate daily enquiries.\n\nWould you like me to share a 2-minute demo?\n\nBest regards,\n${brandName || "Tushar Sharma"}`);
      } else if (mode === "resume") {
        setOutput(`${brandName || "Tushar Sharma"}\nFull-Stack Developer | Noida, India\n\nSUMMARY\nExperienced in ${topic}, delivering production-ready web, mobile, and AI systems.\n\nCORE SKILLS\n• Next.js, React, TypeScript, Flutter, .NET, Node.js\n• WebRTC, LiveKit, SQL Server, PostgreSQL, Docker`);
      } else if (mode === "cover-letter") {
        setOutput(`Dear Hiring Team,\n\nI am excited to apply and bring my hands-on experience in ${topic} to your team. I focus on shipping clean, fast, reliable software end-to-end.\n\nSincerely,\n${brandName || "Tushar Sharma"}`);
      } else if (mode === "caption") {
        setOutput(`Building ${topic} — designed to perform and built to convert. 🚀\n\nDM or tap the link in bio to get yours built.\n\n#${slugWord.slice(0, 14)} #webdev #appdevelopment`);
      } else {
        setOutput(`Processed output for "${topic}".\n\n(Tip: Paste an OpenAI API key below for live LLM generation directly from your browser.)`);
      }
    } catch (e) {
      setOutput(`Error: ${e instanceof Error ? e.message : "Request failed"}`);
    }
    setLoading(false);
  }

  return (
    <div className="tool-ui">
      {["logo-gen", "email", "resume", "cover-letter"].includes(mode) && (
        <label>{mode === "logo-gen" ? "Monogram / Initials (1–3 chars)" : "Your Name"}
          <input type="text" value={brandName} onChange={(e) => setBrandName(e.target.value)} />
        </label>
      )}
      <label>Topic / Text / Prompt
        <textarea rows={5} value={input} onChange={(e) => setInput(e.target.value)} />
      </label>
      {mode !== "logo-gen" && (
        <label>Optional OpenAI API Key (stays in your browser only)
          <input type="password" value={apiKey} onChange={(e) => setApiKey(e.target.value)} placeholder="sk-... (optional for live AI)" />
        </label>
      )}
      <button className="btn btn-solid" type="button" onClick={runAi} disabled={loading}>
        {loading ? "Generating..." : `Generate with ${tool.name}`}
      </button>
      {output && <pre className="tool-pre">{output}</pre>}
      {svgLogo && (
        <div className="tool-output">
          <img src={svgLogo} alt="Generated SVG Logo" style={{ width: 180, height: 180 }} />
          <a className="btn btn-solid btn-sm" href={svgLogo} download="logo.svg">Download SVG Logo</a>
        </div>
      )}
    </div>
  );
}
