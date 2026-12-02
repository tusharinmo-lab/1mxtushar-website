"use client";

import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import type { ToolItem } from "@/lib/tools";

export function UtilityMediaTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [qrText, setQrText] = useState("https://1mxtushar.online/");
  const [upiId, setUpiId] = useState("tushar@upi");
  const [upiName, setUpiName] = useState("Tushar Sharma");
  const [upiAmount, setUpiAmount] = useState("499");
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [barcodeText, setBarcodeText] = useState("1MXTUSHAR2026");

  // Stopwatch / Timer / Clock
  const [ms, setMs] = useState(0);
  const [running, setRunning] = useState(false);
  const [timerSec, setTimerSec] = useState(60);
  const [examDate, setExamDate] = useState("2026-12-31");
  const [alarmTime, setAlarmTime] = useState("08:00");
  const [now, setNow] = useState(() => new Date());

  // Random / Speed
  const [minN, setMinN] = useState(1);
  const [maxN, setMaxN] = useState(100);
  const [namesInput, setNamesInput] = useState("Aman\nPriya\nRohan\nNeha\nVikram\nAnanya");
  const [randOut, setRandOut] = useState("");
  const [speedOut, setSpeedOut] = useState("");

  // Media / Recorder
  const [mediaUrl, setMediaUrl] = useState("");
  const [mediaInfo, setMediaInfo] = useState("");
  const [recUrl, setRecUrl] = useState("");
  const [recording, setRecording] = useState(false);
  const [speedRate, setSpeedRate] = useState(1);
  const [gainVal, setGainVal] = useState(1);
  const mediaRecRef = useRef<MediaRecorder | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const waveCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (mode === "qr-gen" || mode === "upi-qr") {
      const payload =
        mode === "upi-qr"
          ? `upi://pay?pa=${encodeURIComponent(upiId)}&pn=${encodeURIComponent(upiName)}${upiAmount ? `&am=${encodeURIComponent(upiAmount)}` : ""}&cu=INR`
          : qrText || "https://1mxtushar.online/";
      QRCode.toDataURL(payload, { width: 320, margin: 2 }).then(setQrDataUrl).catch(() => {});
    }
  }, [mode, qrText, upiId, upiName, upiAmount]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      if (mode === "stopwatch") setMs((v) => v + 100);
      else if (mode === "timer") setTimerSec((v) => (v > 0 ? v - 1 : 0));
    }, mode === "stopwatch" ? 100 : 1000);
    return () => clearInterval(id);
  }, [running, mode]);

  useEffect(() => {
    if (["world-clock", "alarm", "exam-countdown"].includes(mode)) {
      const id = setInterval(() => setNow(new Date()), 1000);
      return () => clearInterval(id);
    }
  }, [mode]);

  async function startRecording(screen: boolean) {
    try {
      const stream = screen
        ? await navigator.mediaDevices.getDisplayMedia({ video: true, audio: true })
        : await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: BlobPart[] = [];
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      mr.onstop = () => {
        const blob = new Blob(chunks, { type: screen ? "video/webm" : "audio/webm" });
        setRecUrl(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };
      mr.start();
      mediaRecRef.current = mr;
      setRecording(true);
    } catch (e) {
      setMediaInfo(`Permission error: ${e instanceof Error ? e.message : "Denied"}`);
    }
  }

  function stopRecording() {
    mediaRecRef.current?.stop();
    setRecording(false);
  }

  async function onMediaUpload(file: File | undefined) {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setMediaUrl(url);
    setMediaInfo(`File: ${file.name} · Size: ${(file.size / 1024).toFixed(1)} KB · Type: ${file.type || "media"}`);
    if (mode === "audio-studio" && waveCanvasRef.current) {
      try {
        const ctx = new AudioContext();
        const buf = await ctx.decodeAudioData(await file.arrayBuffer());
        setMediaInfo(`File: ${file.name} · Duration: ${buf.duration.toFixed(1)}s · Sample Rate: ${buf.sampleRate} Hz · Channels: ${buf.numberOfChannels}`);
        const c = waveCanvasRef.current;
        const g = c.getContext("2d")!;
        g.clearRect(0, 0, c.width, c.height);
        const data = buf.getChannelData(0);
        const step = Math.ceil(data.length / c.width);
        g.fillStyle = "#f59e0b";
        for (let i = 0; i < c.width; i++) {
          let max = 0;
          for (let j = 0; j < step; j++) max = Math.max(max, Math.abs(data[i * step + j] || 0));
          const h = max * c.height;
          g.fillRect(i, (c.height - h) / 2, 1, Math.max(2, h));
        }
      } catch {
        // ignore decode failures
      }
    }
  }

  function captureVideoThumb() {
    const v = videoRef.current;
    if (!v) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth || 1280;
    c.height = v.videoHeight || 720;
    c.getContext("2d")?.drawImage(v, 0, 0, c.width, c.height);
    setRecUrl(c.toDataURL("image/png"));
  }

  async function runSpeedTest() {
    setSpeedOut("Testing latency & download speed...");
    const t0 = performance.now();
    const res = await fetch("/assets/images/logo.png?t=" + Date.now(), { cache: "no-store" });
    const blob = await res.blob();
    const dt = Math.max((performance.now() - t0) / 1000, 0.001);
    const mbps = ((blob.size * 8) / dt / 1_000_000).toFixed(2);
    setSpeedOut(`Latency: ${Math.round(dt * 1000)} ms · Payload: ${(blob.size / 1024).toFixed(1)} KB · Est. Throughput: ${mbps} Mbps`);
  }

  if (mode === "qr-gen" || mode === "upi-qr") {
    return (
      <div className="tool-ui">
        {mode === "upi-qr" ? (
          <div className="tool-row">
            <label>UPI ID<input type="text" value={upiId} onChange={(e) => setUpiId(e.target.value)} /></label>
            <label>Payee Name<input type="text" value={upiName} onChange={(e) => setUpiName(e.target.value)} /></label>
            <label>Amount (₹)<input type="number" value={upiAmount} onChange={(e) => setUpiAmount(e.target.value)} /></label>
          </div>
        ) : (
          <label>URL or Text<input type="text" value={qrText} onChange={(e) => setQrText(e.target.value)} /></label>
        )}
        {qrDataUrl && (
          <div className="tool-output">
            <img src={qrDataUrl} alt="Generated QR Code" style={{ width: 240, height: 240, borderRadius: 12, background: "#fff", padding: 8 }} />
            <a className="btn btn-solid btn-sm" href={qrDataUrl} download={`${tool.slug}.png`}>Download QR PNG</a>
          </div>
        )}
      </div>
    );
  }

  if (mode === "barcode-gen") {
    const bars = [...barcodeText].map((ch, i) => (ch.charCodeAt(0) % 4) + 1 + (i % 2));
    return (
      <div className="tool-ui">
        <label>Barcode Value<input type="text" value={barcodeText} onChange={(e) => setBarcodeText(e.target.value)} /></label>
        <div className="tool-output" style={{ background: "#fff", padding: 20, borderRadius: 12, color: "#000" }}>
          <svg width={Math.max(200, bars.length * 14)} height="80" viewBox={`0 0 ${Math.max(200, bars.length * 14)} 80`}>
            {bars.map((w, idx) => <rect key={idx} x={10 + idx * 12} y="6" width={w * 2} height="54" fill="#000" />)}
          </svg>
          <p style={{ fontFamily: "monospace", letterSpacing: 3 }}>{barcodeText}</p>
        </div>
      </div>
    );
  }

  if (mode === "stopwatch" || mode === "timer") {
    const display = mode === "stopwatch"
      ? `${String(Math.floor(ms / 60000)).padStart(2, "0")}:${String(Math.floor((ms % 60000) / 1000)).padStart(2, "0")}.${Math.floor((ms % 1000) / 100)}`
      : `${String(Math.floor(timerSec / 60)).padStart(2, "0")}:${String(timerSec % 60).padStart(2, "0")}`;
    return (
      <div className="tool-ui">
        {mode === "timer" && !running && (
          <label>Seconds<input type="number" value={timerSec} onChange={(e) => setTimerSec(Number(e.target.value))} /></label>
        )}
        <div className="tool-result-box"><span>{tool.name}</span><strong style={{ fontSize: "2.4rem" }}>{display}</strong></div>
        <div className="tool-actions">
          <button className="btn btn-solid" type="button" onClick={() => setRunning((r) => !r)}>{running ? "Pause" : "Start"}</button>
          <button className="btn btn-glass" type="button" onClick={() => { setRunning(false); setMs(0); setTimerSec(60); }}>Reset</button>
        </div>
      </div>
    );
  }

  if (mode === "world-clock" || mode === "alarm" || mode === "exam-countdown" || mode === "calendar") {
    const diffDays = Math.max(0, Math.ceil((new Date(examDate).getTime() - now.getTime()) / 86400000));
    return (
      <div className="tool-ui">
        {mode === "exam-countdown" && <label>Target Exam Date<input type="date" value={examDate} onChange={(e) => setExamDate(e.target.value)} /></label>}
        {mode === "alarm" && <label>Alarm Time<input type="time" value={alarmTime} onChange={(e) => setAlarmTime(e.target.value)} /></label>}
        <div className="tool-result-box">
          <span>Live Time</span>
          <strong>{mode === "exam-countdown" ? `${diffDays} Days Left` : now.toLocaleTimeString("en-IN")}</strong>
          <p>IST: {now.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })} · UTC: {now.toUTCString()}</p>
        </div>
      </div>
    );
  }

  if (["rand-num", "rand-name", "rand-team"].includes(mode)) {
    return (
      <div className="tool-ui">
        {mode === "rand-num" ? (
          <div className="tool-row">
            <label>Min<input type="number" value={minN} onChange={(e) => setMinN(Number(e.target.value))} /></label>
            <label>Max<input type="number" value={maxN} onChange={(e) => setMaxN(Number(e.target.value))} /></label>
          </div>
        ) : (
          <label>Names (one per line)<textarea rows={5} value={namesInput} onChange={(e) => setNamesInput(e.target.value)} /></label>
        )}
        <button
          className="btn btn-solid"
          type="button"
          onClick={() => {
            if (mode === "rand-num") {
              setRandOut(String(Math.floor(Math.random() * (maxN - minN + 1)) + minN));
            } else {
              const arr = namesInput.split(/\r?\n/).map((s) => s.trim()).filter(Boolean).sort(() => Math.random() - 0.5);
              if (mode === "rand-name") setRandOut(arr[0] || "Add names");
              else setRandOut(`Team A: ${arr.slice(0, Math.ceil(arr.length / 2)).join(", ")}\nTeam B: ${arr.slice(Math.ceil(arr.length / 2)).join(", ")}`);
            }
          }}
        >
          Generate
        </button>
        {randOut && <pre className="tool-pre">{randOut}</pre>}
      </div>
    );
  }

  if (mode === "speed-test") {
    return (
      <div className="tool-ui">
        <button className="btn btn-solid" type="button" onClick={runSpeedTest}>Run Speed Test</button>
        {speedOut && <div className="tool-result-box"><span>Result</span><strong>{speedOut}</strong></div>}
      </div>
    );
  }

  if (mode === "screen-rec" || mode === "audio-rec") {
    return (
      <div className="tool-ui">
        <div className="tool-actions">
          {!recording ? (
            <button className="btn btn-solid" type="button" onClick={() => startRecording(mode === "screen-rec")}>
              Start {mode === "screen-rec" ? "Screen" : "Audio"} Recording
            </button>
          ) : (
            <button className="btn btn-solid" type="button" onClick={stopRecording}>Stop Recording</button>
          )}
        </div>
        {mediaInfo && <p className="tool-status">{mediaInfo}</p>}
        {recUrl && (
          <div className="tool-output">
            {mode === "screen-rec" ? <video src={recUrl} controls style={{ maxWidth: "100%", borderRadius: 12 }} /> : <audio src={recUrl} controls />}
            <a className="btn btn-solid btn-sm" href={recUrl} download={`${tool.slug}.webm`}>Download Recording</a>
          </div>
        )}
      </div>
    );
  }

  if (mode === "qr-scan") {
    return (
      <div className="tool-ui">
        <div className="tool-drop">
          <input
            type="file"
            accept="image/*"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              const BD = (window as unknown as Record<string, unknown>).BarcodeDetector;
              if (!BD) {
                setMediaInfo("BarcodeDetector API is available in Chrome/Edge; upload an image there to decode.");
                return;
              }
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const detector = new (BD as any)();
              const bmp = await createImageBitmap(f);
              const res = await detector.detect(bmp);
              setMediaInfo(res.length ? `Decoded: ${res[0].rawValue}` : "No QR/barcode detected in image.");
            }}
          />
          <p>Upload a QR / Barcode image to decode</p>
        </div>
        {mediaInfo && <div className="tool-result-box"><span>Scanner Output</span><strong>{mediaInfo}</strong></div>}
      </div>
    );
  }

  // Video & Audio Studio
  return (
    <div className="tool-ui">
      <div className="tool-drop">
        <input type="file" accept={mode.startsWith("audio") ? "audio/*" : "video/*,audio/*"} onChange={(e) => onMediaUpload(e.target.files?.[0])} />
        <p>Select a {mode.startsWith("audio") ? "audio" : "video/audio"} file to inspect &amp; process in browser</p>
      </div>
      {mediaInfo && <p className="tool-info">{mediaInfo}</p>}
      {mode === "audio-studio" && <canvas ref={waveCanvasRef} width={720} height={110} style={{ width: "100%", borderRadius: 10, background: "var(--input-bg)" }} />}
      {mediaUrl && (
        <div className="tool-output">
          {mode.startsWith("audio") ? (
            <audio src={mediaUrl} controls onLoadedMetadata={(e) => { e.currentTarget.playbackRate = speedRate; e.currentTarget.volume = Math.min(1, gainVal); }} />
          ) : (
            <video ref={videoRef} src={mediaUrl} controls style={{ maxWidth: "100%", borderRadius: 12 }} onLoadedMetadata={(e) => { e.currentTarget.playbackRate = speedRate; }} />
          )}
          <div className="tool-row">
            <label className="tool-range">Playback Speed: {speedRate}×<input type="range" min={0.5} max={2} step={0.25} value={speedRate} onChange={(e) => {
              const r = Number(e.target.value); setSpeedRate(r);
              if (videoRef.current) videoRef.current.playbackRate = r;
            }} /></label>
          </div>
          {!mode.startsWith("audio") && (
            <button className="btn btn-solid btn-sm" type="button" onClick={captureVideoThumb}>Capture Frame as PNG Thumbnail</button>
          )}
          {recUrl && (
            <>
              <img src={recUrl} alt="Captured frame" className="tool-result-img" />
              <a className="btn btn-solid btn-sm" href={recUrl} download="thumbnail.png">Download Thumbnail</a>
            </>
          )}
        </div>
      )}
    </div>
  );
}
