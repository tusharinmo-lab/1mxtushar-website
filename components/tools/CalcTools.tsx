"use client";

import { useState } from "react";
import type { ToolItem } from "@/lib/tools";

function numToIndianWords(n: number): string {
  if (!Number.isFinite(n) || n < 0) return "Enter a valid positive number";
  if (n === 0) return "Zero Rupees";
  const ones = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const tens = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const two = (num: number) => (num < 20 ? ones[num] : `${tens[Math.floor(num / 10)]}${num % 10 ? " " + ones[num % 10] : ""}`);
  const three = (num: number) => (num >= 100 ? `${ones[Math.floor(num / 100)]} Hundred${num % 100 ? " " + two(num % 100) : ""}` : two(num));
  const intPart = Math.floor(n);
  const crore = Math.floor(intPart / 10000000);
  const lakh = Math.floor((intPart % 10000000) / 100000);
  const thousand = Math.floor((intPart % 100000) / 1000);
  const rest = intPart % 1000;
  const parts: string[] = [];
  if (crore) parts.push(`${three(crore)} Crore`);
  if (lakh) parts.push(`${two(lakh)} Lakh`);
  if (thousand) parts.push(`${two(thousand)} Thousand`);
  if (rest) parts.push(three(rest));
  return `${parts.join(" ")} Rupees Only`;
}

function toRoman(num: number): string {
  if (num < 1 || num > 3999) return "Enter 1 – 3999";
  const map: Array<[number, string]> = [[1000,"M"],[900,"CM"],[500,"D"],[400,"CD"],[100,"C"],[90,"XC"],[50,"L"],[40,"XL"],[10,"X"],[9,"IX"],[5,"V"],[4,"IV"],[1,"I"]];
  let res = "";
  let n = Math.floor(num);
  for (const [v, s] of map) { while (n >= v) { res += s; n -= v; } }
  return res;
}

export function CalcTools({ tool }: { tool: ToolItem }) {
  const { mode } = tool;
  const [a, setA] = useState(10000);
  const [b, setB] = useState(18);
  const [c, setC] = useState(12);
  const [d, setD] = useState(1);
  const [strA, setStrA] = useState("2000-01-15");
  const [strB, setStrB] = useState(new Date().toISOString().slice(0, 10));
  const [expr, setExpr] = useState("(25 * 4) + Math.sqrt(144)");
  const [sel, setSel] = useState("exclusive");

  function evalMath(s: string) {
    try {
      const safe = s.replace(/[^0-9+\-*/().,%\sMathsqrtpowsincostanlogabsPI]/g, "");
      // eslint-disable-next-line no-new-func
      const val = Function(`"use strict"; return (${safe});`)();
      return String(val);
    } catch {
      return "Invalid expression";
    }
  }

  let resultTitle = "Result";
  let resultValue = "";
  let resultSub = "";

  if (mode === "basic" || mode === "scientific") {
    resultValue = evalMath(expr);
    resultSub = "Supports +, -, *, /, %, (), Math.sqrt(), Math.pow(), Math.sin(), Math.PI";
  } else if (mode === "age") {
    const dob = new Date(strA);
    const now = new Date(strB);
    let yrs = now.getFullYear() - dob.getFullYear();
    let mos = now.getMonth() - dob.getMonth();
    let days = now.getDate() - dob.getDate();
    if (days < 0) { mos -= 1; days += 30; }
    if (mos < 0) { yrs -= 1; mos += 12; }
    resultValue = `${yrs} Years, ${mos} Months, ${days} Days`;
    resultSub = `Total days approx: ${Math.floor((now.getTime() - dob.getTime()) / 86400000)} days`;
  } else if (mode === "date-diff") {
    const diff = Math.abs(new Date(strB).getTime() - new Date(strA).getTime());
    const days = Math.round(diff / 86400000);
    resultValue = `${days} Days`;
    resultSub = `${(days / 7).toFixed(1)} Weeks · ${(days / 30.44).toFixed(1)} Months`;
  } else if (mode === "percentage") {
    const pct = (a * b) / 100;
    resultValue = `${b}% of ${a} = ${pct.toFixed(2)}`;
    resultSub = `If ${a} out of ${b || 1}: ${((a / (b || 1)) * 100).toFixed(2)}%`;
  } else if (mode === "gst") {
    if (sel === "exclusive") {
      const gst = (a * b) / 100;
      resultValue = `Total: ₹${(a + gst).toFixed(2)}`;
      resultSub = `Base: ₹${a.toFixed(2)} · GST (${b}%): ₹${gst.toFixed(2)} (CGST ₹${(gst / 2).toFixed(2)} + SGST ₹${(gst / 2).toFixed(2)})`;
    } else {
      const base = a / (1 + b / 100);
      const gst = a - base;
      resultValue = `Base: ₹${base.toFixed(2)}`;
      resultSub = `GST (${b}%): ₹${gst.toFixed(2)} · Total: ₹${a.toFixed(2)}`;
    }
  } else if (mode === "discount") {
    const save = (a * b) / 100;
    resultValue = `Final Price: ₹${(a - save).toFixed(2)}`;
    resultSub = `You save ₹${save.toFixed(2)} (${b}% off)`;
  } else if (mode === "emi") {
    const r = b / 12 / 100;
    const n = c;
    const emi = r === 0 ? a / n : (a * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const total = emi * n;
    resultValue = `Monthly EMI: ₹${emi.toFixed(0)}`;
    resultSub = `Total Interest: ₹${(total - a).toFixed(0)} · Total Payable: ₹${total.toFixed(0)}`;
  } else if (mode === "simple-interest") {
    const si = (a * b * c) / 100;
    resultValue = `Interest: ₹${si.toFixed(2)}`;
    resultSub = `Total Maturity: ₹${(a + si).toFixed(2)}`;
  } else if (mode === "compound-interest") {
    const amt = a * Math.pow(1 + b / 100 / d, d * c);
    resultValue = `Maturity: ₹${amt.toFixed(2)}`;
    resultSub = `Total Interest Earned: ₹${(amt - a).toFixed(2)}`;
  } else if (mode === "sip") {
    const r = b / 12 / 100;
    const n = c * 12;
    const fv = a * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
    const inv = a * n;
    resultValue = `Est. Value: ₹${fv.toFixed(0)}`;
    resultSub = `Invested: ₹${inv.toFixed(0)} · Wealth Gain: ₹${(fv - inv).toFixed(0)}`;
  } else if (mode === "bmi") {
    const hM = b / 100;
    const bmi = a / (hM * hM || 1);
    const cat = bmi < 18.5 ? "Underweight" : bmi < 25 ? "Normal" : bmi < 30 ? "Overweight" : "Obese";
    resultValue = `BMI: ${bmi.toFixed(1)} (${cat})`;
    resultSub = `Weight: ${a} kg · Height: ${b} cm`;
  } else if (mode === "bmr" || mode === "calorie") {
    const bmr = 10 * a + 6.25 * b - 5 * c + 5;
    resultValue = mode === "bmr" ? `${Math.round(bmr)} kcal/day` : `${Math.round(bmr * (d || 1.375))} kcal/day`;
    resultSub = `Mifflin-St Jeor estimate (Weight ${a}kg, Height ${b}cm, Age ${c}y)`;
  } else if (mode === "salary") {
    const monthly = a / 12;
    const estInHand = monthly * 0.86;
    resultValue = `Est. In-Hand: ₹${Math.round(estInHand).toLocaleString("en-IN")}/mo`;
    resultSub = `Gross Monthly: ₹${Math.round(monthly).toLocaleString("en-IN")} (approx. 14% PF/tax deduction)`;
  } else if (mode === "profit-loss") {
    const diff = b - a;
    const pct = (diff / (a || 1)) * 100;
    resultValue = `${diff >= 0 ? "Profit" : "Loss"}: ₹${Math.abs(diff).toFixed(2)} (${Math.abs(pct).toFixed(2)}%)`;
    resultSub = `Cost: ₹${a} · Selling: ₹${b}`;
  } else if (mode === "cgpa" || mode === "gpa") {
    resultValue = `${a.toFixed(2)} ${mode.toUpperCase()} ≈ ${(a * 9.5).toFixed(1)}%`;
    resultSub = "Standard CBSE/AICTE 9.5× conversion scale";
  } else if (mode === "electricity") {
    resultValue = `Bill: ₹${(a * b).toFixed(2)}`;
    resultSub = `${a} Units (kWh) × ₹${b}/unit`;
  } else if (mode === "fuel") {
    const litres = a / (b || 1);
    resultValue = `Trip Cost: ₹${(litres * c).toFixed(2)}`;
    resultSub = `Fuel Needed: ${litres.toFixed(2)} Litres for ${a} km`;
  } else if (mode === "speed") {
    resultValue = `Speed: ${(a / (b || 1)).toFixed(2)} km/h`;
    resultSub = `${a} km in ${b} hours`;
  } else if (mode === "storage") {
    resultValue = `${a} GB = ${(a * 1024).toFixed(0)} MB`;
    resultSub = `${(a / 1024).toFixed(4)} TB · ${(a * 1024 * 1024).toLocaleString()} KB`;
  } else if (mode === "ratio") {
    const gcd = (x: number, y: number): number => (y === 0 ? x : gcd(y, x % y));
    const g = gcd(Math.abs(Math.round(a)), Math.abs(Math.round(b))) || 1;
    resultValue = `Simplified Ratio: ${Math.round(a) / g} : ${Math.round(b) / g}`;
    resultSub = `Decimal: ${(a / (b || 1)).toFixed(4)}`;
  } else if (mode === "time-add") {
    const mins = a * 60 + b + c;
    resultValue = `${Math.floor(mins / 60)} hrs ${mins % 60} mins`;
    resultSub = `Total: ${mins} minutes`;
  } else if (mode === "attendance") {
    const pct = (a / (b || 1)) * 100;
    const needed = Math.max(0, Math.ceil((0.75 * b - a) / 0.25));
    resultValue = `${pct.toFixed(1)}% Attendance`;
    resultSub = pct >= 75 ? "You meet the 75% requirement!" : `Attend ${needed} more classes consecutively to reach 75%.`;
  } else if (mode === "sci-notation") {
    resultValue = `${a.toExponential(4)}`;
    resultSub = `Standard decimal: ${a}`;
  } else if (mode === "roman") {
    resultValue = toRoman(a);
    resultSub = `Integer ${Math.floor(a)} in Roman numerals`;
  } else if (mode === "inr-words") {
    resultValue = numToIndianWords(a);
    resultSub = `₹${a.toLocaleString("en-IN")}`;
  } else if (mode === "land-area") {
    const sqFt = a * 27225; // Standard Pucca Bigha (UP/North India ~ 27,225 sq ft)
    resultValue = `${a} Bigha ≈ ${(sqFt / 43560).toFixed(3)} Acres`;
    resultSub = `${sqFt.toLocaleString("en-IN")} Sq Ft · ${(sqFt / 9).toLocaleString("en-IN")} Sq Gaj · ${(sqFt / 107639).toFixed(4)} Hectares`;
  } else if (mode === "indian-date") {
    const dt = new Date(strA);
    resultValue = Number.isNaN(dt.getTime()) ? "Invalid date" : dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
    resultSub = `DD/MM/YYYY: ${dt.toLocaleDateString("en-IN")}`;
  } else if (mode === "temp") {
    resultValue = `${a}°C = ${((a * 9) / 5 + 32).toFixed(2)}°F = ${(a + 273.15).toFixed(2)} K`;
  } else if (mode === "length") {
    resultValue = `${a} Meters = ${(a * 3.28084).toFixed(3)} Feet = ${(a / 1000).toFixed(4)} km`;
  } else if (mode === "weight") {
    resultValue = `${a} kg = ${(a * 2.20462).toFixed(3)} lbs = ${(a * 1000).toLocaleString()} g`;
  } else if (mode === "currency" || mode === "unit") {
    resultValue = `₹${(a * (b || 84)).toLocaleString("en-IN")}`;
    resultSub = `${a} units × rate ${b || 84}`;
  }

  return (
    <div className="tool-ui">
      {(mode === "basic" || mode === "scientific") && (
        <label>Math Expression
          <input type="text" value={expr} onChange={(e) => setExpr(e.target.value)} />
        </label>
      )}

      {(mode === "age" || mode === "date-diff" || mode === "indian-date") && (
        <div className="tool-row">
          <label>{mode === "age" ? "Date of Birth" : "Start / Input Date"}<input type="date" value={strA} onChange={(e) => setStrA(e.target.value)} /></label>
          {mode !== "indian-date" && <label>End Date<input type="date" value={strB} onChange={(e) => setStrB(e.target.value)} /></label>}
        </div>
      )}

      {mode !== "basic" && mode !== "scientific" && mode !== "age" && mode !== "date-diff" && mode !== "indian-date" && (
        <div className="tool-row">
          <label>
            {mode === "bmi" || mode === "bmr" || mode === "calorie" ? "Weight (kg)" : mode === "attendance" ? "Classes Attended" : mode === "cgpa" || mode === "gpa" ? "CGPA / GPA" : mode === "salary" ? "Annual CTC (₹)" : "Primary Value"}
            <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} />
          </label>
          {["percentage", "gst", "discount", "emi", "simple-interest", "compound-interest", "sip", "bmi", "bmr", "calorie", "profit-loss", "electricity", "fuel", "speed", "ratio", "time-add", "attendance", "currency", "unit"].includes(mode) && (
            <label>
              {mode === "gst" ? "GST Rate (%)" : mode === "emi" || mode === "simple-interest" || mode === "compound-interest" || mode === "sip" ? "Interest / Return (%)" : mode === "bmi" || mode === "bmr" || mode === "calorie" ? "Height (cm)" : mode === "attendance" ? "Total Classes" : "Second Value / Rate"}
              <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))} />
            </label>
          )}
          {["emi", "simple-interest", "compound-interest", "sip", "bmr", "calorie", "fuel", "time-add"].includes(mode) && (
            <label>
              {mode === "emi" ? "Tenure (Months)" : mode === "simple-interest" || mode === "compound-interest" || mode === "sip" ? "Years" : mode === "fuel" ? "Fuel Price (₹/L)" : "Age / Extra"}
              <input type="number" value={c} onChange={(e) => setC(Number(e.target.value))} />
            </label>
          )}
          {mode === "gst" && (
            <label>GST Mode
              <select value={sel} onChange={(e) => setSel(e.target.value)}>
                <option value="exclusive">Add GST (Exclusive)</option>
                <option value="inclusive">Remove GST (Inclusive)</option>
              </select>
            </label>
          )}
        </div>
      )}

      <div className="tool-result-box">
        <span>{resultTitle}</span>
        <strong>{resultValue}</strong>
        {resultSub && <p>{resultSub}</p>}
      </div>
    </div>
  );
}
