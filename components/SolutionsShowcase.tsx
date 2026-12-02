"use client";

import { useState } from "react";
import { whatsappLink } from "@/lib/site";

type SolutionCategory = {
  id: string;
  label: string;
  headline: string;
  sub: string;
  items: Array<{
    title: string;
    desc: string;
    examples: string[];
  }>;
};

const categories: SolutionCategory[] = [
  {
    id: "apps",
    label: "Mobile Apps",
    headline: "iOS & Android Apps for Every Industry",
    sub: "Built with Flutter & React Native for smooth native performance, push notifications, payments, and Play Store / App Store launch.",
    items: [
      {
        title: "On-Demand & Delivery Apps",
        desc: "Live order tracking, rider/partner app, wallet, Razorpay/Stripe checkout, and instant notifications.",
        examples: ["Food & Grocery Delivery", "Pharmacy & Courier", "Home Services"],
      },
      {
        title: "Booking & Appointment Apps",
        desc: "Real-time slot calendar, staff assignment, reminders, and repeat-visit loyalty.",
        examples: ["Salons & Spas", "Clinics & Doctors", "Turf & Fitness"],
      },
      {
        title: "Social, Community & Creator Apps",
        desc: "Feeds, reels/short video, DMs, follow graphs, moderation tools, and creator monetization.",
        examples: ["Niche Communities", "Fan Clubs", "Campus Networks"],
      },
      {
        title: "EdTech, Fitness & FinTech Apps",
        desc: "Course players, live classes, habit/workout trackers, EMI/ledger tools, and secure auth.",
        examples: ["Coaching & LMS", "Workout & Diet", "Expense & Billing"],
      },
    ],
  },
  {
    id: "ai",
    label: "AI & Automations",
    headline: "AI Agents, Chatbots & Workflow Automation",
    sub: "Cut manual work by 80% with custom LLM pipelines, WhatsApp AI assistants, and automated business operations.",
    items: [
      {
        title: "WhatsApp & Web AI Receptionist",
        desc: "24/7 AI bot that answers customer questions, shares pricing, books appointments, and qualifies leads automatically.",
        examples: ["Clinic Booking Bot", "Real Estate Lead Bot", "Restaurant Orders"],
      },
      {
        title: "Custom Knowledge Base (RAG) AI",
        desc: "Train an AI assistant on your PDFs, catalogues, SOPs, or company data with accurate citations.",
        examples: ["Internal Support AI", "Product Finder", "Legal / Policy Q&A"],
      },
      {
        title: "Business Process & CRM Automation",
        desc: "Auto-sync leads from ads/forms to CRM, generate invoices, send follow-ups, and trigger alerts.",
        examples: ["Lead Auto-Followup", "Invoice & PDF Extraction", "Report Digests"],
      },
      {
        title: "AI Voice & Content Workflows",
        desc: "Automated call summaries, multilingual transcription, and content/catalogue generation pipelines.",
        examples: ["Call Summarizer", "Catalogue Writer", "Smart Support Triage"],
      },
    ],
  },
  {
    id: "realtime",
    label: "Calling & LiveKit",
    headline: "Live Streaming, Calling & Real-Time Systems",
    sub: "Production-tested real-time architecture using WebRTC, LiveKit, Socket.io, and adaptive streaming — powered by experience building Lulu Live.",
    items: [
      {
        title: "1-on-1 & Group Video / Audio Calling",
        desc: "Low-latency HD voice & video calls with screen share, mute controls, call recording, and poor-network fallback.",
        examples: ["Telehealth Consults", "1-on-1 Coaching", "Team Rooms"],
      },
      {
        title: "Live Streaming & Broadcast Platforms",
        desc: "Host-to-many live video with real-time chat, virtual gifting, co-host invites, and moderation.",
        examples: ["Live Commerce", "Creator Streaming", "Virtual Events"],
      },
      {
        title: "Real-Time Chat & Presence",
        desc: "Instant messaging, typing indicators, read receipts, media sharing, and push notifications.",
        examples: ["Support Chat", "Team Messenger", "Buyer-Seller Chat"],
      },
      {
        title: "Adaptive HLS / DASH Media Pipelines",
        desc: "Smooth video playback across slow and fast mobile networks with multi-bitrate transcoding.",
        examples: ["OTT / Video App", "Course Streaming", "Live Sports / Classes"],
      },
    ],
  },
  {
    id: "software",
    label: "CRM & Software",
    headline: "Custom CRMs, ERPs & Admin Dashboards",
    sub: "Tailored internal software built with .NET, Node.js, and SQL/PostgreSQL that fits your team instead of forcing generic tools.",
    items: [
      {
        title: "Custom Sales & Lead CRM",
        desc: "Lead capture, pipeline stages, team assignment, follow-up reminders, and conversion analytics.",
        examples: ["Agency CRM", "Real Estate CRM", "Education Admissions"],
      },
      {
        title: "Billing, GST & Inventory Systems",
        desc: "Stock tracking, barcode/SKU management, supplier orders, and one-click GST PDF invoicing.",
        examples: ["Retail & Wholesale", "Pharmacy Stock", "Warehouse Ops"],
      },
      {
        title: "Clinic, Gym & Institute Management",
        desc: "Member renewals, attendance, batch scheduling, prescriptions/reports, and automated fee reminders.",
        examples: ["Gym ERP", "Dental / Clinic Portal", "Coaching ERP"],
      },
      {
        title: "Multi-Branch & SaaS Admin Portals",
        desc: "Role-based access control, audit logs, branch-wise revenue reports, and REST/API integrations.",
        examples: ["Franchise Dashboard", "B2B SaaS Portal", "Operations Hub"],
      },
    ],
  },
  {
    id: "games",
    label: "Games & Interactive",
    headline: "Mobile Games, Multiplayer & Gamified Apps",
    sub: "Engaging 2D/3D games, real-time multiplayer rooms, leaderboards, and reward mechanics for mobile and web.",
    items: [
      {
        title: "Real-Time Multiplayer & Card/Board Games",
        desc: "Matchmaking rooms, private tables, live turn sync via Socket.io, anti-cheat server logic, and leaderboards.",
        examples: ["Ludo / Board Games", "Live Quiz Battles", "Turn-Based Games"],
      },
      {
        title: "Casual & Hyper-Casual Mobile Games",
        desc: "Smooth 60fps gameplay, sound effects, daily rewards, ad/IAP monetization, and Android/iOS builds.",
        examples: ["Arcade & Puzzle", "Endless Runners", "Kids Learning Games"],
      },
      {
        title: "Gamified Loyalty & Spin-to-Win Apps",
        desc: "Interactive rewards, streaks, badges, and referral leaderboards that boost customer retention.",
        examples: ["Brand Engagement", "Retail Loyalty", "Event Contests"],
      },
      {
        title: "Interactive Web & Canvas Experiences",
        desc: "Custom product configurators, interactive quizzes, and browser mini-games with zero app install.",
        examples: ["Product Customizer", "Brand Microsite", "Web Mini-Games"],
      },
    ],
  },
  {
    id: "web",
    label: "Websites & SaaS",
    headline: "High-Converting Websites, Stores & SaaS",
    sub: "Fast, SEO-optimized Next.js & React web apps built to rank on Google and turn traffic into paying customers.",
    items: [
      {
        title: "Local Business & Brand Websites",
        desc: "Tailored design, mobile-first layout, Google Maps/SEO setup, and direct WhatsApp enquiry flows.",
        examples: ["Cafés & Restaurants", "Salons & Clinics", "Agencies & Firms"],
      },
      {
        title: "E-Commerce & Multi-Vendor Stores",
        desc: "Product variants, cart & checkout, UPI/card payments, order tracking, and WhatsApp order alerts.",
        examples: ["D2C Brands", "Boutiques & Jewellery", "Local Grocery"],
      },
      {
        title: "SaaS Products & MVP Launches",
        desc: "Authentication, subscriptions, user dashboards, billing webhooks, and scalable API backends.",
        examples: ["B2B Tools", "AI SaaS Apps", "Analytics Platforms"],
      },
      {
        title: "Website Redesign & Speed Optimization",
        desc: "Modernize outdated sites for Core Web Vitals, clean mobile UX, and higher Google rankings.",
        examples: ["Legacy Rebuilds", "SEO Overhaul", "Conversion Redesign"],
      },
    ],
  },
];

export function SolutionsShowcase() {
  const [activeId, setActiveId] = useState(categories[0].id);
  const current = categories.find((c) => c.id === activeId) || categories[0];

  return (
    <div className="solutions-wrap">
      <div className="solutions-tabs" role="tablist" aria-label="App and software categories">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={cat.id === activeId}
            className={`sol-tab${cat.id === activeId ? " active" : ""}`}
            onClick={() => setActiveId(cat.id)}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="solutions-panel" role="tabpanel">
        <div className="solutions-panel-head">
          <div>
            <h3>{current.headline}</h3>
            <p>{current.sub}</p>
          </div>
          <a
            className="btn btn-solid btn-sm"
            href={whatsappLink(`Hi Tushar! I want to build something in ${current.label}. Can we discuss?`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            Discuss {current.label} →
          </a>
        </div>

        <div className="solutions-grid">
          {current.items.map((item) => (
            <article key={item.title} className="sol-card">
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
              <div className="sol-examples">
                {item.examples.map((ex) => (
                  <span key={ex}>{ex}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
