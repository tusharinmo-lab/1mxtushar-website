import type { Metadata } from "next";
import Link from "next/link";
import { HomeDemos } from "@/components/HomeDemos";
import { JsonLd } from "@/components/JsonLd";
import { QuickBriefCard } from "@/components/QuickBriefCard";
import { ServiceIcon, type ServiceIconKind } from "@/components/ServiceIcon";
import { SolutionsShowcase } from "@/components/SolutionsShowcase";
import { ToolIcon } from "@/components/ToolIcon";
import { ToolIllustration } from "@/components/ToolIllustration";
import { demoCount, nicheCount } from "@/lib/demos";
import { site, whatsappLink } from "@/lib/site";
import { toolCategories, toolCount, tools, toolUrl } from "@/lib/tools";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: site.url },
};

const services: Array<{
  kind: ServiceIconKind;
  color: string;
  title: string;
  copy: string;
  tags: string[];
}> = [
  {
    kind: "phone",
    color: "#0284c7",
    title: "Mobile Apps (iOS & Android)",
    copy: "Delivery, booking, social, fintech, edtech, and on-demand apps with Flutter & React Native — store-ready from day one.",
    tags: ["Flutter", "React Native", "iOS", "Android"],
  },
  {
    kind: "ai",
    color: "#16a34a",
    title: "AI Automations & Agents",
    copy: "WhatsApp AI bots, lead-qualification agents, RAG knowledge bases, and workflow automations that run 24/7.",
    tags: ["AI Agents", "WhatsApp Bots", "RAG", "Automation"],
  },
  {
    kind: "realtime",
    color: "#e11d48",
    title: "Calling, LiveKit & WebRTC",
    copy: "1-on-1 & group audio/video calling, live streaming, co-hosting, real-time chat, and adaptive HLS/DASH pipelines.",
    tags: ["LiveKit", "WebRTC", "Socket.io", "Streaming"],
  },
  {
    kind: "crm",
    color: "#7c3aed",
    title: "CRM, ERP & Custom Software",
    copy: "Sales CRMs, GST billing, inventory, clinic/gym ERPs, and multi-branch admin dashboards built around your workflow.",
    tags: [".NET", "Node.js", "CRM / ERP", "Dashboards"],
  },
  {
    kind: "game",
    color: "#d97706",
    title: "Games & Gamified Apps",
    copy: "2D/3D casual mobile games, real-time multiplayer rooms, quiz battles, leaderboards, and reward mechanics.",
    tags: ["Multiplayer", "2D / 3D", "Leaderboards", "Socket.io"],
  },
  {
    kind: "website",
    color: "#0284c7",
    title: "Websites, E-Commerce & SaaS",
    copy: "Fast, SEO-first Next.js websites, online booking portals, D2C stores, and full-stack SaaS MVPs that convert.",
    tags: ["Next.js", "SaaS", "E-Commerce", "SEO"],
  },
];

const processSteps = [
  {
    num: "01",
    title: "Idea & Free Demo",
    copy: "Tell me your business or app idea on WhatsApp. I map the scope, suggest the right stack, and share a clear plan + demo concept.",
  },
  {
    num: "02",
    title: "UI/UX & Architecture",
    copy: "Clean mobile-first screens, database schema, API design, and real-time / AI integrations planned before writing production code.",
  },
  {
    num: "03",
    title: "Full-Stack Build",
    copy: "Rapid, transparent milestones with live staging links so you can test the app, website, or CRM on your own phone as it's built.",
  },
  {
    num: "04",
    title: "Launch & Scale",
    copy: "Domain, SSL, Linux/Windows server, Play Store & App Store release, plus ongoing updates and support as your users grow.",
  },
];

const stackGroups = [
  { label: "Frontend & Mobile", items: ["Next.js", "React.js", "TypeScript", "Flutter", "React Native"] },
  { label: "Backend & APIs", items: [".NET", "ASP.NET MVC", "Node.js", "REST APIs", "Microservices"] },
  { label: "Real-Time & AI", items: ["LiveKit", "WebRTC", "Socket.io", "HLS / DASH", "AI Agents & RAG"] },
  { label: "Data & Cloud", items: ["SQL Server", "PostgreSQL", "MySQL", "Redis", "Docker", "Linux / Nginx"] },
];

const faqs = [
  {
    q: "What types of apps and software can you build?",
    a: "Almost anything end-to-end: Android & iOS mobile apps (delivery, booking, social, edtech, fitness), AI chatbots & workflow automations, WebRTC/LiveKit audio-video calling & live streaming apps, custom CRMs/ERPs, multiplayer/casual games, and high-converting Next.js websites or SaaS platforms.",
  },
  {
    q: "How fast can you deliver a project?",
    a: "A starter business website takes around 7 days. Custom CRMs, AI automations, and full mobile apps typically launch an MVP in 2–5 weeks depending on features and integrations.",
  },
  {
    q: "Do you handle backend, database, hosting, and Play Store / App Store release?",
    a: "Yes — everything end-to-end. I handle frontend, backend APIs, database design, server setup (Linux/Windows/Docker/Nginx), SSL, and Play Store / App Store publishing.",
  },
  {
    q: "Can you add AI automation or WhatsApp bots to my existing business?",
    a: "Yes. I can integrate 24/7 WhatsApp AI receptionists, CRM auto-sync, invoice/PDF extraction, and custom AI assistants trained on your business data.",
  },
  {
    q: "How do I get a quote or see a demo first?",
    a: "Just message me on WhatsApp with your business name or app idea. For local businesses, I can show you one of 148+ live demos or prepare a quick concept before we start.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.2-.7.3-.9.9-1.1 2.2-.2 3.9a11.6 11.6 0 0 0 4.5 4.2c1.7.8 2.4.9 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.1-.5-.2Z" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main id="top">
      <JsonLd data={faqSchema} />

      <section className="hero" aria-labelledby="hero-heading">
        <div className="container hero-inner">
          <div className="hero-grid">
            <div className="hero-copy">
              <span className="hero-kicker">Full-Stack Developer · Noida, India</span>
              <h1 id="hero-heading" className="display-xl">
                Tushar <span className="accent">Sharma.</span>
              </h1>
              <p className="hero-role">
                I build <b>apps, AI automations, calling systems, CRMs &amp; games</b>
              </p>
              <p className="hero-tagline">
                From <strong>iOS &amp; Android apps</strong>, <strong>LiveKit / WebRTC video calling</strong>, and <strong>24/7 AI agents</strong> to{" "}
                <strong>custom CRMs, games, and high-converting business websites</strong> — built end-to-end and ready to scale.
              </p>
              <div className="hero-ctas">
                <a className="btn btn-solid" href={whatsappLink("Hi Tushar! I want to build an app or website.")} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />
                  WhatsApp Me
                </a>
                <a className="btn btn-glass" href="#solutions">
                  See What I Build
                </a>
                <Link className="btn btn-glass" href="/demos/">
                  {demoCount} Live Demos
                </Link>
                <Link className="btn btn-glass" href="/tools/">
                  Free Online Tools
                </Link>
              </div>
              <div className="hero-stats">
                <div className="stat-chip">
                  <b>{demoCount}+</b>
                  <span>Live demo websites</span>
                </div>
                <div className="stat-chip">
                  <b>5+ yrs</b>
                  <span>Full-stack &amp; real-time</span>
                </div>
                <div className="stat-chip">
                  <b>End-to-End</b>
                  <span>App, AI, Backend &amp; Cloud</span>
                </div>
              </div>
            </div>
            <div className="hero-portrait-wrap">
              <img
                className="hero-portrait"
                src="/assets/images/tushar-portrait.png"
                alt="Tushar Sharma — Full-Stack Developer"
                fetchPriority="high"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-heading">
        <div className="container">
          <div className="section-head">
            <span className="kicker">Core capabilities</span>
            <h2 id="services-heading">
              Everything Under One Roof<span className="dot">.</span>
            </h2>
            <p>Whether you need a customer-winning website, a full mobile app, AI automation, or real-time video calling — I build the complete system.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article key={service.title} className="svc-card">
                <div className="svc-inner">
                  <ServiceIcon kind={service.kind} color={service.color} />
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <div className="tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="solutions" className="alt-band" aria-labelledby="solutions-heading">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Apps &amp; Software Matrix</span>
            <h2 id="solutions-heading">
              What I Can Build For You<span className="dot">.</span>
            </h2>
            <p>Explore every category of mobile app, AI workflow, calling system, business software, game, and website I build.</p>
          </div>
          <SolutionsShowcase />
        </div>
      </section>

      <section id="work" aria-labelledby="work-heading">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Live portfolio</span>
            <h2 id="work-heading">
              Selected Work<span className="dot">.</span>
            </h2>
            <p>{demoCount} live demo websites across {nicheCount} business niches — open any demo to see the experience.</p>
          </div>
          <HomeDemos />
        </div>
      </section>

      <section id="tools" className="alt-band" aria-labelledby="tools-heading">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Free utility suite</span>
            <h2 id="tools-heading">
              {toolCount}+ Free Online Tools<span className="dot">.</span>
            </h2>
            <p>All {toolCategories.length} categories — Image, PDF, Calculators, Developer, SEO, AI, Video, Audio, Student &amp; India-specific tools, running fast in your browser.</p>
          </div>

          <div className="tool-cats-grid">
            {toolCategories.map((cat) => {
              const count = tools.filter((t) => t.category === cat).length;
              return (
                <Link key={cat} href={`/tools/?category=${encodeURIComponent(cat)}`} className="tool-cat-card">
                  <ToolIcon category={cat} size="sm" />
                  <div>
                    <strong>{cat}</strong>
                    <span>{count} tools</span>
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="tools-grid" style={{ marginTop: 28 }}>
            {[
              "image-to-pdf",
              "merge-pdf",
              "gst-calculator",
              "emi-calculator",
              "json-formatter",
              "upi-qr-generator",
              "passport-size-photo-maker",
              "photo-under-20kb",
              "youtube-thumbnail-downloader",
              "ai-text-summarizer",
              "word-counter",
              "screen-recorder",
            ]
              .map((slug) => tools.find((t) => t.slug === slug))
              .filter((t): t is NonNullable<typeof t> => Boolean(t))
              .map((tool) => (
                <Link key={tool.slug} href={toolUrl(tool.slug)} className="tool-card">
                  <ToolIllustration tool={tool} />
                  <div className="tool-card-body">
                    <span className="tool-cat-badge">{tool.category}</span>
                    <h3>{tool.name}</h3>
                    <p>{tool.description}</p>
                    <span className="tool-open">Open Tool →</span>
                  </div>
                </Link>
              ))}
          </div>

          <div className="demos-more-wrap">
            <Link className="btn btn-solid" href="/tools/">
              Explore All {toolCount} Tools →
            </Link>
          </div>
        </div>
      </section>

      <section id="process" className="alt-band" aria-labelledby="process-heading">
        <div className="container">
          <div className="section-head">
            <span className="kicker">How we ship</span>
            <h2 id="process-heading">
              From Idea to Production<span className="dot">.</span>
            </h2>
            <p>A clear, predictable 4-step process — no agency bloat, direct communication with the developer building your product.</p>
          </div>
          <div className="process-grid">
            {processSteps.map((step) => (
              <article key={step.num} className="process-card">
                <span className="process-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" aria-labelledby="about-heading">
        <div className="container about-grid">
          <div className="about-copy">
            <span className="kicker">Introduction</span>
            <h2 id="about-heading">
              About Me<span className="dot">.</span>
            </h2>
            <p>
              I&apos;m <strong>Tushar Sharma</strong>, a full-stack developer based in Noida. By day I architect and scale{" "}
              <strong>live-streaming &amp; real-time calling apps</strong> — handling WebRTC, LiveKit, real-time chat, and high-concurrency backends (my flagship project is <strong>Lulu Live</strong>).
            </p>
            <p>
              Alongside real-time systems, I build <strong>AI automations</strong>, <strong>custom CRMs &amp; ERPs</strong>,{" "}
              <strong>multiplayer &amp; casual games</strong>, and <strong>{demoCount}+ websites</strong> that help local businesses across India get more customers online.
            </p>
            <p>
              One developer, complete ownership — from UI/UX and mobile apps to backend APIs, databases, cloud servers, and app store launches.
            </p>
          </div>
          <div className="about-stack-card">
            <div className="about-stack-head">
              <h3>Core Tech Stack</h3>
              <Link href="/skills/">Full skills →</Link>
            </div>
            <div className="about-stack-groups">
              {stackGroups.map((group) => (
                <div key={group.label} className="about-stack-group">
                  <span>{group.label}</span>
                  <div className="about-stack-items">
                    {group.items.map((item) => (
                      <b key={item}>{item}</b>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="alt-band" aria-labelledby="faq-heading">
        <div className="container">
          <div className="section-head center">
            <span className="kicker">Questions</span>
            <h2 id="faq-heading">
              Frequently Asked<span className="dot">.</span>
            </h2>
            <p>Quick answers on what I build, timelines, and how we get started.</p>
          </div>
          <div className="faq-list">
            {faqs.map((item) => (
              <details key={item.q} className="faq-item">
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" aria-labelledby="contact-heading">
        <div className="container contact-grid">
          <div className="contact-panel">
            <span className="kicker">Get in touch</span>
            <h2 id="contact-heading">
              Let&apos;s Talk<span className="dot">.</span>
            </h2>
            <p className="lede">Tell me what you want to build — app, AI automation, calling platform, CRM, game, or website — and I&apos;ll reply with a plan &amp; quote.</p>
            <div className="contact-actions">
              <a className="btn btn-solid" href={whatsappLink("Hi Tushar! I want to discuss a project.")} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon />
                WhatsApp Me
              </a>
              <a className="btn btn-glass" href={`tel:${site.phoneTel}`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Call Me
              </a>
              <a className="btn btn-glass" href={`mailto:${site.email}?subject=Project%20Enquiry`}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
                Email Me
              </a>
            </div>
            <address className="contact-meta">
              <span>Based in Noida, working with clients across India &amp; worldwide</span>
              <span className="fine">
                WhatsApp preferred · Calls: {site.phoneDisplay} ·{" "}
                <a href={`mailto:${site.email}`} className="email-link">
                  {site.email}
                </a>
              </span>
            </address>
            <div className="social-row">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram — @1mxtushar">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.9.1s-3.6 0-4.9-.1c-3.3-.1-4.8-1.7-4.9-4.9-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8C2.4 4 4 2.4 7.2 2.3c1.2-.1 1.6-.1 4.8-.1ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.2-9.4a1.2 1.2 0 1 0 0-2.4 1.2 1.2 0 0 0 0 2.4Z" />
                </svg>
              </a>
              <a href={site.x} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter) — @1MxTushar">
                <svg viewBox="0 0 24 24">
                  <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-6.4L6.4 22H3.2l7.3-8.3L1.6 2H8l4.4 5.9L18.9 2Zm-1.1 17.8h1.7L7.1 3.9H5.3l12.5 15.9Z" />
                </svg>
              </a>
            </div>
          </div>
          <QuickBriefCard />
        </div>
      </section>
    </main>
  );
}
