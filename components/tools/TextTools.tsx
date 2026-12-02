"use client";

import { useState } from "react";
import type { ToolItem } from "@/lib/tools";

const HINGLISH_MAP: Record<string, string> = {
  namaste: "नमस्ते", bharat: "भारत", india: "इंडिया", dost: "दोस्त", bhai: "भाई",
  website: "वेबसाइट", app: "ऐप", business: "बिज़नेस", dhanyavad: "धन्यवाद", shukriya: "शुक्रिया",
  kaise: "कैसे", ho: "हो", hai: "है", hain: "हैं", hum: "हम", aap: "आप", mera: "मेरा", naam: "नाम",
  tushar: "तुषार", sharma: "शर्मा", noida: "नोएडा", delhi: "दिल्ली", kaam: "काम", accha: "अच्छा",
};

const KRUTI_SAMPLE: Array<[string, string]> = [
  ["d", "क"], ["[k", "ख"], ["x", "ग"], ["?k", "घ"], ["p", "च"], ["N", "छ"], ["t", "ज"], ["÷", "झ"],
  ["V", "ट"], ["B", "ठ"], ["M", "ड"], ["<", "ढ"], ["r", "त"], ["Fk", "थ"], ["n", "द"], ["/k", "ध"], ["u", "न"],
  ["i", "प"], ["Q", "फ"], ["c", "ब"], ["Hk", "भ"], ["e", "म"], [";", "य"], ["j", "र"], ["y", "ल"], ["o", "व"],
  ["'k", "श"], ["\"k", "ष"], ["l", "स"], ["g", "ह"], ["k", "ा"], ["f", "ि"], ["h", "ी"], ["q", "ु"], ["w", "ू"],
];

export function TextTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [text, setText] = useState(
    mode === "diff"
      ? "Hello world\nLine two\nLine three"
      : mode === "hindi-type"
        ? "namaste dost mera naam tushar hai"
        : "Tushar Sharma builds fast websites, mobile apps, AI automations, and custom CRMs in Noida, India."
  );
  const [text2, setText2] = useState("Hello world\nLine 2 updated\nLine three");
  const [findStr, setFindStr] = useState("websites");
  const [replaceStr, setReplaceStr] = useState("digital products");
  const [output, setOutput] = useState("");
  const [typingStart, setTypingStart] = useState<number | null>(null);
  const [typingInput, setTypingInput] = useState("");
  const [citeAuthor, setCiteAuthor] = useState("Sharma, T.");
  const [citeTitle, setCiteTitle] = useState("Modern Full-Stack Systems");
  const [citeYear, setCiteYear] = useState("2026");

  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const chars = text.length;
  const charsNoSpace = text.replace(/\s/g, "").length;
  const sentences = text.split(/[.!?]+/).filter((s) => s.trim()).length;

  function runText(action?: string) {
    const act = action || mode;
    if (act === "upper") setOutput(text.toUpperCase());
    else if (act === "lower") setOutput(text.toLowerCase());
    else if (act === "title") setOutput(text.replace(/\w\S*/g, (w) => w[0].toUpperCase() + w.slice(1).toLowerCase()));
    else if (act === "reverse") setOutput(text.split("").reverse().join(""));
    else if (act === "clean-spaces") setOutput(text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim());
    else if (act === "dedupe-lines") setOutput([...new Set(text.split(/\r?\n/))].join("\n"));
    else if (act === "dedupe-words") setOutput([...new Set(text.split(/\s+/))].join(" "));
    else if (act === "sort") setOutput(text.split(/\r?\n/).sort((a, b) => a.localeCompare(b)).join("\n"));
    else if (act === "slug") setOutput(text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""));
    else if (act === "find-replace") setOutput(text.split(findStr).join(replaceStr));
    else if (act === "lorem") {
      setOutput("Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.\n\nUt enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.");
    } else if (act === "md-html") {
      const html = text
        .replace(/^### (.*)$/gm, "<h3>$1</h3>")
        .replace(/^## (.*)$/gm, "<h2>$1</h2>")
        .replace(/^# (.*)$/gm, "<h1>$1</h1>")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>");
      setOutput(html);
    } else if (act === "diff") {
      const a = text.split(/\r?\n/);
      const b = text2.split(/\r?\n/);
      const max = Math.max(a.length, b.length);
      const res: string[] = [];
      for (let i = 0; i < max; i++) {
        if (a[i] === b[i]) res.push(`  ${a[i] ?? ""}`);
        else {
          if (a[i] !== undefined) res.push(`- ${a[i]}`);
          if (b[i] !== undefined) res.push(`+ ${b[i]}`);
        }
      }
      setOutput(res.join("\n"));
    } else if (act === "fancy") {
      const boldMap = (ch: string) => {
        const c = ch.charCodeAt(0);
        if (c >= 65 && c <= 90) return String.fromCodePoint(0x1d400 + (c - 65));
        if (c >= 97 && c <= 122) return String.fromCodePoint(0x1d41a + (c - 97));
        return ch;
      };
      setOutput([...text].map(boldMap).join(""));
    } else if (act === "small") {
      const small = "ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘǫʀꜱᴛᴜᴠᴡxʏᴢ";
      setOutput(text.toLowerCase().replace(/[a-z]/g, (c) => small[c.charCodeAt(0) - 97] || c));
    } else if (act === "invisible") {
      const zw = "\u200B\u200B\u200B";
      navigator.clipboard?.writeText(zw);
      setOutput("Copied 3 invisible zero-width characters (\\u200B) to clipboard!");
    } else if (act === "tts") {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
        setOutput("Speaking text...");
      }
    } else if (act === "stt") {
      const SR = (window as unknown as Record<string, unknown>).SpeechRecognition || (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
      if (!SR) {
        setOutput("Speech Recognition is supported in Chrome/Edge desktop & Android.");
        return;
      }
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const rec = new (SR as any)();
      rec.lang = "en-IN";
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      rec.onresult = (ev: any) => setText((prev) => `${prev} ${ev.results[0][0].transcript}`.trim());
      rec.start();
      setOutput("Listening... speak into your microphone.");
    } else if (act === "readability") {
      const avg = words / Math.max(sentences, 1);
      const score = Math.max(0, Math.min(100, Math.round(206.835 - 1.015 * avg - 84.6 * 1.5)));
      setOutput(`Flesch Reading Ease: ${score}/100\nWords: ${words} · Sentences: ${sentences} · Avg Words/Sentence: ${avg.toFixed(1)}`);
    } else if (act === "density") {
      const counts = new Map<string, number>();
      text.toLowerCase().match(/[a-z0-9]{3,}/g)?.forEach((w) => counts.set(w, (counts.get(w) || 0) + 1));
      const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
      setOutput(top.map(([w, c]) => `${w}: ${c} (${((c / Math.max(words, 1)) * 100).toFixed(1)}%)`).join("\n"));
    } else if (act === "hindi-type") {
      setOutput(text.split(/\s+/).map((w) => HINGLISH_MAP[w.toLowerCase()] || w).join(" "));
    } else if (act === "kruti-unicode") {
      let res = text;
      KRUTI_SAMPLE.forEach(([k, u]) => { res = res.split(k).join(u); });
      setOutput(res);
    } else if (act === "unicode-kruti") {
      let res = text;
      KRUTI_SAMPLE.forEach(([k, u]) => { res = res.split(u).join(k); });
      setOutput(res);
    } else if (act === "citation") {
      setOutput(
        `APA: ${citeAuthor} (${citeYear}). ${citeTitle}.\nMLA: ${citeAuthor} "${citeTitle}." ${citeYear}.\nChicago: ${citeAuthor} ${citeTitle}. ${citeYear}.`
      );
    } else if (act === "doc-export") {
      const blob = new Blob([text], { type: "application/msword" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "document.doc";
      a.click();
      setOutput("Downloaded document.doc");
    } else if (act === "doc-merge") {
      setOutput(`${text}\n\n---\n\n${text2}`);
    } else if (act === "timetable") {
      setOutput("Mon: Core Subject (2h) + Practice (1h)\nTue: Revision (1.5h) + Mock Test (1h)\nWed: Core Subject (2h) + Notes\nThu: Problem Solving (2h)\nFri: Weak Topics (2h)\nSat: Full Mock Test\nSun: Rest & Light Review");
    } else if (act === "quiz" || act === "flashcard") {
      setOutput("Q1: What does HTTP 200 mean? → OK\nQ2: Which protocol powers WebRTC media? → UDP/RTP\nQ3: What is Next.js static export flag? → output: 'export'");
    }
  }

  const typingTarget = "The quick brown fox jumps over the lazy dog while Tushar builds fast web apps in Noida.";
  const elapsedMin = typingStart ? Math.max((Date.now() - typingStart) / 60000, 0.05) : 0;
  const typedWords = typingInput.trim() ? typingInput.trim().split(/\s+/).length : 0;
  const wpm = typingStart ? Math.round(typedWords / elapsedMin) : 0;

  return (
    <div className="tool-ui">
      {mode === "typing-test" ? (
        <>
          <div className="tool-result-box"><span>Prompt</span><p>{typingTarget}</p></div>
          <textarea
            rows={4}
            value={typingInput}
            onChange={(e) => {
              if (!typingStart) setTypingStart(Date.now());
              setTypingInput(e.target.value);
            }}
            placeholder="Start typing the prompt above..."
          />
          <div className="tool-result-box"><span>Live Speed</span><strong>{wpm} WPM</strong><p>Characters typed: {typingInput.length}/{typingTarget.length}</p></div>
        </>
      ) : (
        <>
          {mode === "citation" && (
            <div className="tool-row">
              <label>Author<input type="text" value={citeAuthor} onChange={(e) => setCiteAuthor(e.target.value)} /></label>
              <label>Title<input type="text" value={citeTitle} onChange={(e) => setCiteTitle(e.target.value)} /></label>
              <label>Year<input type="text" value={citeYear} onChange={(e) => setCiteYear(e.target.value)} /></label>
            </div>
          )}

          <label>Input Text
            <textarea rows={6} value={text} onChange={(e) => setText(e.target.value)} />
          </label>

          {(mode === "diff" || mode === "doc-merge") && (
            <label>Second Text
              <textarea rows={5} value={text2} onChange={(e) => setText2(e.target.value)} />
            </label>
          )}

          {mode === "find-replace" && (
            <div className="tool-row">
              <label>Find<input type="text" value={findStr} onChange={(e) => setFindStr(e.target.value)} /></label>
              <label>Replace with<input type="text" value={replaceStr} onChange={(e) => setReplaceStr(e.target.value)} /></label>
            </div>
          )}

          <div className="tool-result-box">
            <span>Live Stats</span>
            <strong>{words} Words · {chars} Characters</strong>
            <p>{charsNoSpace} chars (no spaces) · {sentences} sentences · ~{Math.max(1, Math.ceil(words / 200))} min read</p>
          </div>

          <div className="tool-actions">
            {mode === "case" ? (
              <>
                <button className="btn btn-solid btn-sm" type="button" onClick={() => runText("upper")}>UPPERCASE</button>
                <button className="btn btn-glass btn-sm" type="button" onClick={() => runText("lower")}>lowercase</button>
                <button className="btn btn-glass btn-sm" type="button" onClick={() => runText("title")}>Title Case</button>
              </>
            ) : (
              <button className="btn btn-solid" type="button" onClick={() => runText()}>Run {tool.name}</button>
            )}
            {output && (
              <button className="btn btn-glass btn-sm" type="button" onClick={() => navigator.clipboard?.writeText(output)}>
                Copy Output
              </button>
            )}
          </div>

          {output && <pre className="tool-pre">{output}</pre>}
        </>
      )}
    </div>
  );
}
