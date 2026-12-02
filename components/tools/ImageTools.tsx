"use client";

import { useEffect, useRef, useState } from "react";
import { PDFDocument } from "pdf-lib";
import type { ToolItem } from "@/lib/tools";

type PresetSpec = { width: number; height: number; maxKb?: number; label: string };

const PRESETS: Record<string, PresetSpec> = {
  passport: { width: 413, height: 531, label: "Passport (3.5×4.5 cm @ 300 DPI)" },
  "sig-resize": { width: 140, height: 60, label: "Signature (140×60 px)" },
  "pan-photo": { width: 213, height: 213, maxKb: 30, label: "PAN Card (213×213 px, <30 KB)" },
  "ssc-photo": { width: 413, height: 531, maxKb: 50, label: "SSC Photo (3.5×4.5 cm, <50 KB)" },
  "upsc-photo": { width: 500, height: 500, maxKb: 250, label: "UPSC Photo (500×500 px, <250 KB)" },
  "rrb-photo": { width: 413, height: 531, maxKb: 70, label: "Railway RRB (35×45 mm, <70 KB)" },
  "under-10kb": { width: 300, height: 120, maxKb: 10, label: "Under 10 KB" },
  "under-20kb": { width: 400, height: 480, maxKb: 20, label: "Under 20 KB" },
  "under-50kb": { width: 600, height: 720, maxKb: 50, label: "Under 50 KB" },
  "under-100kb": { width: 900, height: 1080, maxKb: 100, label: "Under 100 KB" },
};

export function ImageTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrl, setPreviewUrl] = useState("");
  const [outputUrl, setOutputUrl] = useState("");
  const [outputInfo, setOutputInfo] = useState("");
  const [base64Text, setBase64Text] = useState("");
  const [pickedColor, setPickedColor] = useState("#f59e0b");
  const [quality, setQuality] = useState(82);
  const [width, setWidth] = useState(PRESETS[mode]?.width || 800);
  const [height, setHeight] = useState(PRESETS[mode]?.height || 600);
  const [angle, setAngle] = useState(90);
  const [blurPx, setBlurPx] = useState(6);
  const [brightness, setBrightness] = useState(110);
  const [contrast, setContrast] = useState(112);
  const [watermarkText, setWatermarkText] = useState("1mxtushar.online");
  const [topText, setTopText] = useState("WHEN THE CODE WORKS");
  const [bottomText, setBottomText] = useState("ON THE FIRST TRY");
  const [bgColor, setBgColor] = useState("transparent");
  const [threshold, setThreshold] = useState(230);
  const [status, setStatus] = useState("");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    setOutputUrl("");
    setOutputInfo("");
    setStatus("");
    if (PRESETS[mode]) {
      setWidth(PRESETS[mode].width);
      setHeight(PRESETS[mode].height);
    }
  }, [mode]);

  function onFileChange(list: FileList | null) {
    if (!list || !list.length) return;
    const arr = Array.from(list);
    setFiles(arr);
    const url = URL.createObjectURL(arr[0]);
    setPreviewUrl(url);
    setOutputUrl("");
    setOutputInfo(`Loaded: ${arr[0].name} (${(arr[0].size / 1024).toFixed(1)} KB)`);
    const img = new Image();
    img.onload = () => {
      if (!PRESETS[mode]) {
        setWidth(img.naturalWidth);
        setHeight(img.naturalHeight);
      }
      if (mode === "color-pick" && canvasRef.current) {
        const c = canvasRef.current;
        c.width = Math.min(600, img.naturalWidth);
        c.height = Math.round((c.width / img.naturalWidth) * img.naturalHeight);
        const ctx = c.getContext("2d");
        ctx?.drawImage(img, 0, 0, c.width, c.height);
      }
      if (mode === "metadata") {
        setOutputInfo(
          `File: ${arr[0].name} | Type: ${arr[0].type || "unknown"} | Size: ${(arr[0].size / 1024).toFixed(2)} KB | Dimensions: ${img.naturalWidth} × ${img.naturalHeight} px | Aspect: ${(img.naturalWidth / img.naturalHeight).toFixed(2)}`
        );
      }
    };
    img.src = url;
  }

  function loadImg(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = URL.createObjectURL(file);
    });
  }

  async function canvasToTargetKb(canvas: HTMLCanvasElement, mime: string, maxKb?: number): Promise<Blob> {
    let q = quality / 100;
    let blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), mime, q));
    if (!maxKb) return blob;
    while (blob.size > maxKb * 1024 && q > 0.12) {
      q -= 0.08;
      blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), "image/jpeg", q));
    }
    return blob;
  }

  async function runProcess() {
    setStatus("Processing...");
    try {
      if (mode === "from-base64") {
        if (!base64Text.trim()) {
          setStatus("Paste a Base64 Data URL or raw base64 string first.");
          return;
        }
        const src = base64Text.trim().startsWith("data:") ? base64Text.trim() : `data:image/png;base64,${base64Text.trim()}`;
        setOutputUrl(src);
        setStatus("Decoded Base64 image.");
        return;
      }

      if (!files.length) {
        setStatus("Please select an image file first.");
        return;
      }

      if (mode === "to-base64") {
        const reader = new FileReader();
        reader.onload = () => {
          setBase64Text(String(reader.result || ""));
          setStatus("Encoded to Base64.");
        };
        reader.readAsDataURL(files[0]);
        return;
      }

      if (mode === "img-to-pdf") {
        const pdf = await PDFDocument.create();
        for (const f of files) {
          const img = await loadImg(f);
          const c = document.createElement("canvas");
          c.width = img.naturalWidth;
          c.height = img.naturalHeight;
          c.getContext("2d")!.drawImage(img, 0, 0);
          const jpgBlob = await new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/jpeg", 0.92));
          const jpgBytes = await jpgBlob.arrayBuffer();
          const embedded = await pdf.embedJpg(jpgBytes);
          const page = pdf.addPage([embedded.width, embedded.height]);
          page.drawImage(embedded, { x: 0, y: 0, width: embedded.width, height: embedded.height });
        }
        const bytes = await pdf.save();
        const url = URL.createObjectURL(new Blob([new Uint8Array(bytes)], { type: "application/pdf" }));
        setOutputUrl(url);
        setOutputInfo(`Created PDF with ${files.length} page(s) (${(bytes.byteLength / 1024).toFixed(1)} KB)`);
        setStatus("PDF ready to download.");
        return;
      }

      if (mode === "collage" || mode === "joiner") {
        const imgs = await Promise.all(files.map(loadImg));
        const c = document.createElement("canvas");
        const ctx = c.getContext("2d")!;
        if (mode === "joiner" && imgs.length >= 2) {
          const w = Math.max(imgs[0].naturalWidth, imgs[1].naturalWidth);
          const h1 = Math.round((w / imgs[0].naturalWidth) * imgs[0].naturalHeight);
          const h2 = Math.round((w / imgs[1].naturalWidth) * imgs[1].naturalHeight);
          c.width = w;
          c.height = h1 + h2;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, c.width, c.height);
          ctx.drawImage(imgs[0], 0, 0, w, h1);
          ctx.drawImage(imgs[1], 0, h1, w, h2);
        } else {
          const cols = Math.min(3, imgs.length);
          const rows = Math.ceil(imgs.length / cols);
          const cellW = 400;
          const cellH = 300;
          c.width = cols * cellW;
          c.height = rows * cellH;
          ctx.fillStyle = "#0f172a";
          ctx.fillRect(0, 0, c.width, c.height);
          imgs.forEach((im, i) => {
            const x = (i % cols) * cellW;
            const y = Math.floor(i / cols) * cellH;
            ctx.drawImage(im, x, y, cellW, cellH);
          });
        }
        const blob = await new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/jpeg", 0.92));
        setOutputUrl(URL.createObjectURL(blob));
        setOutputInfo(`${c.width}×${c.height} px (${(blob.size / 1024).toFixed(1)} KB)`);
        setStatus("Combined image ready.");
        return;
      }

      if (mode === "favicon") {
        const img = await loadImg(files[0]);
        const c = document.createElement("canvas");
        c.width = 180;
        c.height = 180;
        c.getContext("2d")!.drawImage(img, 0, 0, 180, 180);
        const blob = await new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/png"));
        setOutputUrl(URL.createObjectURL(blob));
        setOutputInfo("180×180 PNG favicon ready (works for Apple Touch & browser icons).");
        setStatus("Favicon generated.");
        return;
      }

      const img = await loadImg(files[0]);
      const c = document.createElement("canvas");
      const ctx = c.getContext("2d")!;
      let targetW = width || img.naturalWidth;
      let targetH = height || img.naturalHeight;

      if (mode === "rotate") {
        const rad = (angle * Math.PI) / 180;
        const swap = angle % 180 !== 0;
        c.width = swap ? img.naturalHeight : img.naturalWidth;
        c.height = swap ? img.naturalWidth : img.naturalHeight;
        ctx.translate(c.width / 2, c.height / 2);
        ctx.rotate(rad);
        ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
      } else if (mode === "flip") {
        c.width = img.naturalWidth;
        c.height = img.naturalHeight;
        ctx.translate(c.width, 0);
        ctx.scale(-1, 1);
        ctx.drawImage(img, 0, 0);
      } else if (mode === "crop") {
        const cw = Math.min(targetW, img.naturalWidth);
        const ch = Math.min(targetH, img.naturalHeight);
        c.width = cw;
        c.height = ch;
        const sx = Math.max(0, (img.naturalWidth - cw) / 2);
        const sy = Math.max(0, (img.naturalHeight - ch) / 2);
        ctx.drawImage(img, sx, sy, cw, ch, 0, 0, cw, ch);
      } else {
        if (mode === "compress" || mode === "blur" || mode === "enhance" || mode === "watermark" || mode === "meme" || mode === "bg-remove" || mode.startsWith("convert-")) {
          targetW = img.naturalWidth;
          targetH = img.naturalHeight;
        }
        c.width = targetW;
        c.height = targetH;
        if (mode === "blur") ctx.filter = `blur(${blurPx}px)`;
        if (mode === "enhance") ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(110%)`;
        if (mode === "convert-jpg") {
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, targetW, targetH);
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        ctx.filter = "none";

        if (mode === "bg-remove") {
          const data = ctx.getImageData(0, 0, targetW, targetH);
          const d = data.data;
          for (let i = 0; i < d.length; i += 4) {
            if (d[i] > threshold && d[i + 1] > threshold && d[i + 2] > threshold) {
              if (bgColor === "transparent") d[i + 3] = 0;
              else if (bgColor === "white") { d[i] = 255; d[i + 1] = 255; d[i + 2] = 255; }
              else { d[i] = 224; d[i + 1] = 242; d[i + 2] = 254; }
            }
          }
          ctx.putImageData(data, 0, 0);
        }

        if (mode === "watermark") {
          ctx.font = `bold ${Math.max(20, Math.round(targetW / 18))}px sans-serif`;
          ctx.fillStyle = "rgba(255,255,255,0.55)";
          ctx.textAlign = "center";
          ctx.fillText(watermarkText, targetW / 2, targetH - 36);
        }

        if (mode === "meme") {
          const fs = Math.max(24, Math.round(targetW / 12));
          ctx.font = `900 ${fs}px Impact, sans-serif`;
          ctx.textAlign = "center";
          ctx.strokeStyle = "#000";
          ctx.lineWidth = Math.max(4, fs / 8);
          ctx.fillStyle = "#fff";
          if (topText) {
            ctx.strokeText(topText, targetW / 2, fs + 16);
            ctx.fillText(topText, targetW / 2, fs + 16);
          }
          if (bottomText) {
            ctx.strokeText(bottomText, targetW / 2, targetH - 20);
            ctx.fillText(bottomText, targetW / 2, targetH - 20);
          }
        }
      }

      const mime =
        mode === "convert-png" || mode === "bg-remove"
          ? "image/png"
          : mode === "convert-webp"
            ? "image/webp"
            : "image/jpeg";
      const preset = PRESETS[mode];
      const blob = await canvasToTargetKb(c, mime, preset?.maxKb);
      setOutputUrl(URL.createObjectURL(blob));
      setOutputInfo(`${c.width}×${c.height} px · ${(blob.size / 1024).toFixed(1)} KB`);
      setStatus("Done!");
    } catch (e) {
      setStatus(`Error: ${e instanceof Error ? e.message : "Failed to process image"}`);
    }
  }

  const ext = mode === "img-to-pdf" ? "pdf" : mode === "convert-png" || mode === "bg-remove" || mode === "favicon" ? "png" : mode === "convert-webp" ? "webp" : "jpg";

  return (
    <div className="tool-ui">
      {mode !== "from-base64" && (
        <div className="tool-drop">
          <input
            type="file"
            accept="image/*"
            multiple={mode === "img-to-pdf" || mode === "collage" || mode === "joiner"}
            onChange={(e) => onFileChange(e.target.files)}
          />
          <p>{mode === "img-to-pdf" || mode === "collage" || mode === "joiner" ? "Select one or more images" : "Choose an image (PNG, JPG, WebP, SVG)"}</p>
        </div>
      )}

      {(mode === "resize" || mode === "crop" || PRESETS[mode]) && (
        <div className="tool-row">
          <label>Width (px)<input type="number" value={width} onChange={(e) => setWidth(Number(e.target.value))} /></label>
          <label>Height (px)<input type="number" value={height} onChange={(e) => setHeight(Number(e.target.value))} /></label>
        </div>
      )}

      {(mode === "compress" || mode === "convert-jpg" || mode === "convert-webp") && (
        <label className="tool-range">Quality: {quality}%<input type="range" min={10} max={100} value={quality} onChange={(e) => setQuality(Number(e.target.value))} /></label>
      )}

      {mode === "rotate" && (
        <div className="tool-row">
          <label>Angle (°)<input type="number" value={angle} onChange={(e) => setAngle(Number(e.target.value))} /></label>
        </div>
      )}

      {mode === "blur" && (
        <label className="tool-range">Blur: {blurPx}px<input type="range" min={1} max={30} value={blurPx} onChange={(e) => setBlurPx(Number(e.target.value))} /></label>
      )}

      {mode === "enhance" && (
        <div className="tool-row">
          <label className="tool-range">Brightness: {brightness}%<input type="range" min={60} max={160} value={brightness} onChange={(e) => setBrightness(Number(e.target.value))} /></label>
          <label className="tool-range">Contrast: {contrast}%<input type="range" min={60} max={160} value={contrast} onChange={(e) => setContrast(Number(e.target.value))} /></label>
        </div>
      )}

      {mode === "bg-remove" && (
        <div className="tool-row">
          <label className="tool-range">Threshold: {threshold}<input type="range" min={140} max={250} value={threshold} onChange={(e) => setThreshold(Number(e.target.value))} /></label>
          <label>New Background
            <select value={bgColor} onChange={(e) => setBgColor(e.target.value)}>
              <option value="transparent">Transparent (PNG)</option>
              <option value="white">Clean White</option>
              <option value="blue">Light Blue</option>
            </select>
          </label>
        </div>
      )}

      {mode === "watermark" && (
        <label>Watermark Text<input type="text" value={watermarkText} onChange={(e) => setWatermarkText(e.target.value)} /></label>
      )}

      {mode === "meme" && (
        <div className="tool-row">
          <label>Top Text<input type="text" value={topText} onChange={(e) => setTopText(e.target.value)} /></label>
          <label>Bottom Text<input type="text" value={bottomText} onChange={(e) => setBottomText(e.target.value)} /></label>
        </div>
      )}

      {(mode === "to-base64" || mode === "from-base64") && (
        <label>Base64 String
          <textarea rows={5} value={base64Text} onChange={(e) => setBase64Text(e.target.value)} placeholder="Base64 Data URL..." />
        </label>
      )}

      {mode === "color-pick" && (
        <div className="tool-preview">
          <p>Click anywhere on the image to pick color: <b>{pickedColor}</b></p>
          <canvas
            ref={canvasRef}
            style={{ cursor: "crosshair", maxWidth: "100%", borderRadius: 12 }}
            onClick={(e) => {
              const c = canvasRef.current;
              if (!c) return;
              const rect = c.getBoundingClientRect();
              const x = Math.floor(((e.clientX - rect.left) / rect.width) * c.width);
              const y = Math.floor(((e.clientY - rect.top) / rect.height) * c.height);
              const px = c.getContext("2d")?.getImageData(x, y, 1, 1).data;
              if (px) {
                const hex = `#${[px[0], px[1], px[2]].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
                setPickedColor(`${hex} (rgb(${px[0]}, ${px[1]}, ${px[2]}))`);
              }
            }}
          />
        </div>
      )}

      {mode !== "color-pick" && mode !== "metadata" && (
        <button className="btn btn-solid" type="button" onClick={runProcess}>
          Process &amp; Generate
        </button>
      )}

      {status && <p className="tool-status">{status}</p>}
      {outputInfo && <p className="tool-info">{outputInfo}</p>}

      {outputUrl && (
        <div className="tool-output">
          {mode !== "img-to-pdf" && <img src={outputUrl} alt="Processed output" className="tool-result-img" />}
          <a className="btn btn-solid btn-sm" href={outputUrl} download={`${tool.slug}.${ext}`}>
            Download {ext.toUpperCase()}
          </a>
        </div>
      )}
      {!outputUrl && previewUrl && mode !== "color-pick" && (
        <div className="tool-preview">
          <img src={previewUrl} alt="Original preview" className="tool-result-img" />
        </div>
      )}
    </div>
  );
}
