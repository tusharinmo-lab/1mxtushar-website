"use client";

import { useState } from "react";
import type { ToolItem } from "@/lib/tools";

// Minimal pure-JS MD5 implementation for client-side checksums
function md5(str: string): string {
  const bytes = new TextEncoder().encode(str);
  const words: number[] = [];
  for (let i = 0; i < bytes.length; i++) words[i >> 2] = (words[i >> 2] || 0) | (bytes[i] << ((i % 4) * 8));
  words[bytes.length >> 2] = (words[bytes.length >> 2] || 0) | (0x80 << ((bytes.length % 4) * 8));
  const bitLen = bytes.length * 8;
  const lenIdx = (((bytes.length + 8) >> 6) + 1) * 16;
  while (words.length < lenIdx) words.push(0);
  words[lenIdx - 2] = bitLen & 0xffffffff;
  words[lenIdx - 1] = Math.floor(bitLen / 0x100000000);
  const s = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K = Array.from({ length: 64 }, (_, i) => Math.floor(Math.abs(Math.sin(i + 1)) * 0x100000000) >>> 0);
  let [a0, b0, c0, d0] = [0x67452301, 0xefcdab89, 0x98badcfe, 0x10325476];
  for (let i = 0; i < words.length; i += 16) {
    let [A, B, C, D] = [a0, b0, c0, d0];
    for (let j = 0; j < 64; j++) {
      let F = 0, g = 0;
      if (j < 16) { F = (B & C) | (~B & D); g = j; }
      else if (j < 32) { F = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
      else if (j < 48) { F = B ^ C ^ D; g = (3 * j + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * j) % 16; }
      const temp = D;
      D = C;
      C = B;
      const sum = (A + F + K[j] + (words[i + g] >>> 0)) >>> 0;
      B = (B + ((sum << s[j]) | (sum >>> (32 - s[j])))) >>> 0;
      A = temp;
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0; c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }
  return [a0, b0, c0, d0].map((v) => [0, 8, 16, 24].map((sh) => ((v >>> sh) & 0xff).toString(16).padStart(2, "0")).join("")).join("");
}

function jsonToXml(obj: unknown, root = "root"): string {
  if (typeof obj !== "object" || obj === null) return `<${root}>${String(obj)}</${root}>`;
  if (Array.isArray(obj)) return obj.map((v) => jsonToXml(v, "item")).join("\n");
  const inner = Object.entries(obj).map(([k, v]) => jsonToXml(v, k)).join("\n  ");
  return `<${root}>\n  ${inner}\n</${root}>`;
}

export function DevTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [input, setInput] = useState(
    mode === "csv-json"
      ? "name,city,niche\nBrewtilla Cafe,Delhi,Cafe\nDentoaesthetics,Noida,Clinic"
      : mode === "jwt"
        ? "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IlR1c2hhciBTaGFybWEiLCJpYXQiOjE3MzU2ODk2MDB9.signature"
        : mode === "unix"
          ? String(Math.floor(Date.now() / 1000))
          : mode === "color"
            ? "#f59e0b"
            : mode === "yt-thumb"
              ? "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
              : mode === "utm"
                ? "https://1mxtushar.online/"
                : mode === "sitemap-gen"
                  ? "https://1mxtushar.online/\nhttps://1mxtushar.online/demos/\nhttps://1mxtushar.online/tools/"
                  : '{"name":"Tushar Sharma","role":"Full-Stack Developer","city":"Noida"}'
  );
  const [extra, setExtra] = useState(mode === "regex" ? "[A-Z][a-z]+" : mode === "utm" ? "whatsapp" : "My Website Title");
  const [extra2, setExtra2] = useState("Fast, modern websites and apps built for your business.");
  const [pwLen, setPwLen] = useState(16);
  const [output, setOutput] = useState("");
  const [thumbId, setThumbId] = useState("");

  async function runDev() {
    try {
      if (mode === "json-format") {
        setOutput(JSON.stringify(JSON.parse(input), null, 2));
      } else if (mode === "json-xml") {
        setOutput(jsonToXml(JSON.parse(input), "data"));
      } else if (mode === "xml-json") {
        const doc = new DOMParser().parseFromString(input, "text/xml");
        const err = doc.querySelector("parsererror");
        if (err) throw new Error("Invalid XML");
        const walk = (el: Element): unknown => {
          if (!el.children.length) return el.textContent;
          const res: Record<string, unknown> = {};
          Array.from(el.children).forEach((ch) => { res[ch.tagName] = walk(ch); });
          return res;
        };
        setOutput(JSON.stringify({ [doc.documentElement.tagName]: walk(doc.documentElement) }, null, 2));
      } else if (mode === "csv-json") {
        const lines = input.trim().split(/\r?\n/);
        const headers = lines[0].split(",").map((s) => s.trim());
        const rows = lines.slice(1).map((line) => {
          const vals = line.split(",");
          return Object.fromEntries(headers.map((h, i) => [h, (vals[i] || "").trim()]));
        });
        setOutput(JSON.stringify(rows, null, 2));
      } else if (mode === "json-csv") {
        const arr = JSON.parse(input);
        const list = Array.isArray(arr) ? arr : [arr];
        const keys = Object.keys(list[0] || {});
        const csv = [keys.join(","), ...list.map((r) => keys.map((k) => `"${String(r[k] ?? "").replace(/"/g, '""')}"`).join(","))].join("\n");
        setOutput(csv);
      } else if (mode === "html-format") {
        setOutput(input.replace(/>\s*</g, ">\n<").trim());
      } else if (mode === "css-min" || mode === "js-min") {
        setOutput(input.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};:,])\s*/g, "$1").trim());
      } else if (mode === "sql-format") {
        setOutput(input.replace(/\b(SELECT|FROM|WHERE|JOIN|LEFT JOIN|INNER JOIN|GROUP BY|ORDER BY|HAVING|LIMIT|INSERT INTO|VALUES|UPDATE|SET|DELETE FROM)\b/gi, (m) => `\n${m.toUpperCase()}`).trim());
      } else if (mode === "base64-enc") {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else if (mode === "base64-dec") {
        setOutput(decodeURIComponent(escape(atob(input.trim()))));
      } else if (mode === "url-enc") {
        setOutput(encodeURIComponent(input));
      } else if (mode === "url-dec") {
        setOutput(decodeURIComponent(input));
      } else if (mode === "uuid") {
        setOutput(Array.from({ length: 5 }, () => crypto.randomUUID()).join("\n"));
      } else if (mode === "password") {
        const chars = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*";
        const arr = new Uint32Array(pwLen);
        crypto.getRandomValues(arr);
        setOutput(Array.from(arr, (x) => chars[x % chars.length]).join(""));
      } else if (mode === "hash") {
        const data = new TextEncoder().encode(input);
        const [s1, s256, s512] = await Promise.all([
          crypto.subtle.digest("SHA-1", data),
          crypto.subtle.digest("SHA-256", data),
          crypto.subtle.digest("SHA-512", data),
        ]);
        const hex = (b: ArrayBuffer) => Array.from(new Uint8Array(b)).map((x) => x.toString(16).padStart(2, "0")).join("");
        setOutput(`SHA-1:\n${hex(s1)}\n\nSHA-256:\n${hex(s256)}\n\nSHA-512:\n${hex(s512)}`);
      } else if (mode === "md5") {
        setOutput(md5(input));
      } else if (mode === "regex") {
        const re = new RegExp(extra, "g");
        const matches = [...input.matchAll(re)].map((m) => m[0]);
        setOutput(`Matches (${matches.length}):\n${matches.join("\n") || "No matches"}`);
      } else if (mode === "jwt") {
        const [h, p] = input.trim().split(".");
        const dec = (s: string) => JSON.parse(atob(s.replace(/-/g, "+").replace(/_/g, "/")));
        setOutput(`HEADER:\n${JSON.stringify(dec(h), null, 2)}\n\nPAYLOAD:\n${JSON.stringify(dec(p), null, 2)}`);
      } else if (mode === "unix") {
        const num = Number(input.trim());
        const ms = input.trim().length <= 10 ? num * 1000 : num;
        const dt = Number.isNaN(ms) ? new Date(input) : new Date(ms);
        setOutput(`UTC: ${dt.toUTCString()}\nIST: ${dt.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}\nUnix (s): ${Math.floor(dt.getTime() / 1000)}`);
      } else if (mode === "color") {
        const hex = input.trim().replace("#", "");
        const n = parseInt(hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex, 16);
        const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
        setOutput(`HEX: #${hex}\nRGB: rgb(${r}, ${g}, ${b})`);
      } else if (mode === "html-entity") {
        setOutput(input.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"));
      } else if (mode === "cron") {
        setOutput(`Cron: ${extra || "0 9 * * 1-5"}\nRuns at minute 0, hour 9, Mon–Fri.`);
      } else if (mode === "meta-gen" || mode === "og-preview") {
        setOutput(
          `<title>${extra}</title>\n<meta name="description" content="${extra2}" />\n<meta property="og:title" content="${extra}" />\n<meta property="og:description" content="${extra2}" />\n\nTitle length: ${extra.length}/60 chars · Description length: ${extra2.length}/160 chars`
        );
      } else if (mode === "robots-gen") {
        setOutput(`User-agent: *\nAllow: /\n\nSitemap: ${input.trim().replace(/\/$/, "")}/sitemap.xml`);
      } else if (mode === "sitemap-gen") {
        const urls = input.split(/\r?\n/).map((u) => u.trim()).filter(Boolean);
        setOutput(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>`);
      } else if (mode === "schema-gen") {
        setOutput(JSON.stringify({ "@context": "https://schema.org", "@type": "LocalBusiness", name: extra, description: extra2, url: input }, null, 2));
      } else if (mode === "utm") {
        const u = new URL(input.trim());
        u.searchParams.set("utm_source", extra || "whatsapp");
        u.searchParams.set("utm_medium", "social");
        u.searchParams.set("utm_campaign", extra2 || "launch");
        setOutput(u.toString());
      } else if (mode === "yt-thumb") {
        const m = input.match(/(?:v=|youtu\.be\/|shorts\/)([A-Za-z0-9_-]{11})/);
        const id = m ? m[1] : input.trim();
        setThumbId(id);
        setOutput(`https://img.youtube.com/vi/${id}/maxresdefault.jpg\nhttps://img.youtube.com/vi/${id}/hqdefault.jpg`);
      }
    } catch (e) {
      setOutput(`Error: ${e instanceof Error ? e.message : "Invalid input"}`);
    }
  }

  return (
    <div className="tool-ui">
      {["regex", "cron", "meta-gen", "og-preview", "schema-gen", "utm"].includes(mode) && (
        <div className="tool-row">
          <label>{mode === "regex" ? "Regex Pattern" : mode === "utm" ? "utm_source" : mode === "cron" ? "Cron Expression" : "Title / Name"}
            <input type="text" value={extra} onChange={(e) => setExtra(e.target.value)} />
          </label>
          {["meta-gen", "og-preview", "schema-gen", "utm"].includes(mode) && (
            <label>{mode === "utm" ? "utm_campaign" : "Description"}
              <input type="text" value={extra2} onChange={(e) => setExtra2(e.target.value)} />
            </label>
          )}
        </div>
      )}

      {mode === "password" && (
        <label className="tool-range">Length: {pwLen}<input type="range" min={8} max={64} value={pwLen} onChange={(e) => setPwLen(Number(e.target.value))} /></label>
      )}

      {!["uuid", "password"].includes(mode) && (
        <label>Input
          <textarea rows={6} value={input} onChange={(e) => setInput(e.target.value)} />
        </label>
      )}

      <div className="tool-actions">
        <button className="btn btn-solid" type="button" onClick={runDev}>Run Tool</button>
        {output && (
          <button className="btn btn-glass btn-sm" type="button" onClick={() => navigator.clipboard?.writeText(output)}>
            Copy Output
          </button>
        )}
      </div>

      {output && <pre className="tool-pre">{output}</pre>}
      {thumbId && (
        <div className="tool-preview">
          <img src={`https://img.youtube.com/vi/${thumbId}/hqdefault.jpg`} alt="YouTube thumbnail" className="tool-result-img" />
        </div>
      )}
    </div>
  );
}
