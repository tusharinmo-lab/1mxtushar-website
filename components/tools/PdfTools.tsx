"use client";

import { useState } from "react";
import { PDFDocument, StandardFonts, degrees, rgb } from "pdf-lib";
import type { ToolItem } from "@/lib/tools";

export function PdfTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [files, setFiles] = useState<File[]>([]);
  const [pagesInput, setPagesInput] = useState("1,2");
  const [angle, setAngle] = useState(90);
  const [watermark, setWatermark] = useState("CONFIDENTIAL");
  const [plainText, setPlainText] = useState("Hello from 1mxtushar.online!\n\nType or paste your notes here to generate a clean PDF.");
  const [outputUrl, setOutputUrl] = useState("");
  const [outputText, setOutputText] = useState("");
  const [status, setStatus] = useState("");

  function parsePages(str: string, max: number): number[] {
    return str
      .split(",")
      .map((s) => parseInt(s.trim(), 10) - 1)
      .filter((n) => !Number.isNaN(n) && n >= 0 && n < max);
  }

  async function runPdf() {
    setStatus("Processing PDF...");
    setOutputUrl("");
    setOutputText("");
    try {
      if (mode === "text-to-pdf") {
        const pdf = await PDFDocument.create();
        const font = await pdf.embedFont(StandardFonts.Helvetica);
        let page = pdf.addPage([595, 842]);
        let y = 790;
        for (const line of plainText.split("\n")) {
          if (y < 50) {
            page = pdf.addPage([595, 842]);
            y = 790;
          }
          page.drawText(line.slice(0, 95), { x: 48, y, size: 11, font, color: rgb(0.1, 0.1, 0.15) });
          y -= 18;
        }
        const bytes = await pdf.save();
        setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
        setStatus(`Created PDF (${(bytes.byteLength / 1024).toFixed(1)} KB).`);
        return;
      }

      if (!files.length) {
        setStatus("Please select a PDF file first.");
        return;
      }

      if (mode === "merge") {
        const merged = await PDFDocument.create();
        for (const f of files) {
          const src = await PDFDocument.load(await f.arrayBuffer(), { ignoreEncryption: true });
          const copied = await merged.copyPages(src, src.getPageIndices());
          copied.forEach((p) => merged.addPage(p));
        }
        const bytes = await merged.save();
        setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
        setStatus(`Merged ${files.length} PDFs (${merged.getPageCount()} pages).`);
        return;
      }

      if (mode === "compare") {
        if (files.length < 2) {
          setStatus("Select 2 PDF files to compare.");
          return;
        }
        const p1 = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
        const p2 = await PDFDocument.load(await files[1].arrayBuffer(), { ignoreEncryption: true });
        setOutputText(
          `File 1: ${files[0].name} — ${p1.getPageCount()} pages, ${(files[0].size / 1024).toFixed(1)} KB, Title: ${p1.getTitle() || "N/A"}\n` +
          `File 2: ${files[1].name} — ${p2.getPageCount()} pages, ${(files[1].size / 1024).toFixed(1)} KB, Title: ${p2.getTitle() || "N/A"}`
        );
        setStatus("Comparison complete.");
        return;
      }

      const src = await PDFDocument.load(await files[0].arrayBuffer(), { ignoreEncryption: true });
      const total = src.getPageCount();

      if (mode === "metadata" || mode === "inspect" || mode === "pdf-to-text" || mode === "pdf-to-img") {
        setOutputText(
          `File: ${files[0].name}\nPages: ${total}\nSize: ${(files[0].size / 1024).toFixed(1)} KB\n` +
          `Title: ${src.getTitle() || "N/A"}\nAuthor: ${src.getAuthor() || "N/A"}\nCreator: ${src.getCreator() || "N/A"}\nProducer: ${src.getProducer() || "N/A"}`
        );
        if (mode === "inspect") {
          const bytes = await src.save();
          setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
        }
        setStatus("PDF inspected.");
        return;
      }

      if (mode === "split" || mode === "extract-pages") {
        const indices = mode === "split" ? [0] : parsePages(pagesInput, total);
        if (!indices.length) {
          setStatus(`Enter valid page numbers between 1 and ${total}.`);
          return;
        }
        const out = await PDFDocument.create();
        const copied = await out.copyPages(src, indices);
        copied.forEach((p) => out.addPage(p));
        const bytes = await out.save();
        setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
        setStatus(`Extracted ${indices.length} page(s) out of ${total}.`);
        return;
      }

      if (mode === "remove-pages") {
        const removeSet = new Set(parsePages(pagesInput, total));
        const keep = src.getPageIndices().filter((i) => !removeSet.has(i));
        if (!keep.length) {
          setStatus("Cannot remove all pages.");
          return;
        }
        const out = await PDFDocument.create();
        const copied = await out.copyPages(src, keep);
        copied.forEach((p) => out.addPage(p));
        const bytes = await out.save();
        setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
        setStatus(`Kept ${keep.length} of ${total} pages.`);
        return;
      }

      if (mode === "reorder") {
        const order = src.getPageIndices().reverse();
        const out = await PDFDocument.create();
        const copied = await out.copyPages(src, order);
        copied.forEach((p) => out.addPage(p));
        const bytes = await out.save();
        setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
        setStatus(`Reordered ${total} pages.`);
        return;
      }

      if (mode === "rotate") {
        src.getPages().forEach((p) => p.setRotation(degrees(angle)));
      } else if (mode === "watermark") {
        const font = await src.embedFont(StandardFonts.HelveticaBold);
        src.getPages().forEach((p) => {
          const { width, height } = p.getSize();
          p.drawText(watermark || "CONFIDENTIAL", {
            x: width / 4,
            y: height / 2,
            size: 32,
            font,
            color: rgb(0.75, 0.2, 0.2),
            opacity: 0.35,
            rotate: degrees(35),
          });
        });
      } else if (mode === "page-numbers") {
        const font = await src.embedFont(StandardFonts.Helvetica);
        src.getPages().forEach((p, idx) => {
          const { width } = p.getSize();
          p.drawText(`Page ${idx + 1} of ${total}`, {
            x: width / 2 - 28,
            y: 20,
            size: 10,
            font,
            color: rgb(0.3, 0.3, 0.3),
          });
        });
      }

      const bytes = await src.save({ useObjectStreams: true });
      setOutputUrl(URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" })));
      setStatus(`Saved PDF (${total} pages, ${(bytes.byteLength / 1024).toFixed(1)} KB).`);
    } catch (e) {
      setStatus(`Error: ${e instanceof Error ? e.message : "Could not process PDF (file may be password-encrypted)."}`);
    }
  }

  return (
    <div className="tool-ui">
      {mode === "text-to-pdf" ? (
        <label>Document Text
          <textarea rows={8} value={plainText} onChange={(e) => setPlainText(e.target.value)} />
        </label>
      ) : (
        <div className="tool-drop">
          <input
            type="file"
            accept="application/pdf"
            multiple={mode === "merge" || mode === "compare"}
            onChange={(e) => setFiles(Array.from(e.target.files || []))}
          />
          <p>{files.length ? `${files.length} PDF(s) selected` : "Choose PDF file(s) — processed 100% locally in your browser"}</p>
        </div>
      )}

      {(mode === "extract-pages" || mode === "remove-pages") && (
        <label>Page Numbers (comma-separated, e.g. 1,3,5)
          <input type="text" value={pagesInput} onChange={(e) => setPagesInput(e.target.value)} />
        </label>
      )}

      {mode === "rotate" && (
        <label>Rotation Angle
          <select value={angle} onChange={(e) => setAngle(Number(e.target.value))}>
            <option value={90}>90° Clockwise</option>
            <option value={180}>180°</option>
            <option value={270}>270° (90° Counter-Clockwise)</option>
          </select>
        </label>
      )}

      {mode === "watermark" && (
        <label>Watermark / Stamp Text
          <input type="text" value={watermark} onChange={(e) => setWatermark(e.target.value)} />
        </label>
      )}

      <button className="btn btn-solid" type="button" onClick={runPdf}>
        Process PDF
      </button>

      {status && <p className="tool-status">{status}</p>}
      {outputText && <pre className="tool-pre">{outputText}</pre>}
      {outputUrl && (
        <div className="tool-output">
          <a className="btn btn-solid btn-sm" href={outputUrl} download={`${tool.slug}.pdf`}>
            Download PDF
          </a>
        </div>
      )}
    </div>
  );
}
