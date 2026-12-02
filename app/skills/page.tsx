import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { site, whatsappLink } from "@/lib/site";

const title = "Full-Stack Developer Skills";
const description =
  "Skills of Tushar Sharma, a full-stack developer in Noida: React, Next.js, Flutter, .NET, Node.js, WebRTC, LiveKit, SQL, Docker and production deployment.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/skills/" },
  openGraph: {
    title: `${title} · Tushar Sharma`,
    description,
    url: `${site.url}/skills/`,
  },
};

const crumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "Skills", item: `${site.url}/skills/` },
  ],
};

const categories = [
  { kicker: "Languages", color: "c-yellow", title: "Core Languages", chips: ["JavaScript", "TypeScript", "C#", "HTML5", "CSS3"], core: ["JavaScript", "TypeScript", "C#"] },
  { kicker: "Frontend", color: "c-cyan", title: "Web Interfaces", chips: ["React.js", "Next.js", "Tailwind CSS", "Bootstrap", "Three.js / WebGL"], core: ["React.js"] },
  { kicker: "Mobile", color: "c-pink", title: "iOS & Android Apps", chips: ["Flutter", "React Native", "Android Studio", "Play Store & App Store Release"], core: ["Flutter", "React Native"] },
  { kicker: "Backend", color: "c-violet", title: "Servers & APIs", chips: [".NET", "ASP.NET", "ASP.NET MVC", ".NET Core", "Node.js", "Express.js", "REST APIs", "Microservices", "GraphQL"], core: [".NET", "ASP.NET", "Node.js", "REST APIs"] },
  { kicker: "Real-time", color: "c-yellow", title: "Streaming & Calling", chips: ["WebRTC", "LiveKit", "Socket.io", "Live Streaming", "Adaptive Streaming (HLS/DASH)"], core: ["WebRTC", "LiveKit", "Socket.io"] },
  { kicker: "AI & Automation", color: "c-cyan", title: "AI Agents & Workflows", chips: ["OpenAI / Gemini APIs", "RAG Pipelines", "WhatsApp AI Bots", "n8n / Automation", "Document OCR"], core: ["WhatsApp AI Bots", "RAG Pipelines"] },
  { kicker: "Data", color: "c-cyan", title: "Databases", chips: ["SQL Server", "MySQL", "PostgreSQL", "Redis", "Firebase"], core: ["SQL Server"] },
  { kicker: "DevOps", color: "c-pink", title: "Servers & Deployment", chips: ["Docker", "Windows Server", "Linux Server", "IIS", "Nginx", "GitHub Actions (CI/CD)"], core: ["Docker"] },
  { kicker: "Toolbox", color: "c-violet", title: "Tools & Practices", chips: ["Git", "GitHub", "Postman", "Swagger / OpenAPI", "JWT & OAuth 2.0", "Razorpay / Stripe", "Push Notifications", "Agile / Scrum"], core: ["Git", "GitHub"] },
];

export default function SkillsPage() {
  return (
    <main id="top">
      <JsonLd data={crumbs} />
      <section className="skills-hero">
        <div className="container">
          <p className="crumb">
            <Link href="/">Home</Link> / Skills
          </p>
          <span className="kicker reveal">My Arsenal</span>
          <h1 className="reveal" style={{ ["--d" as string]: "0.08s" }}>
            Skills<span className="dot">.</span>
          </h1>
          <p className="skills-sub reveal" style={{ ["--d" as string]: "0.16s" }}>
            Every technology I use to take an idea from a napkin sketch to a production app used by thousands.
          </p>
          <div className="skills-stats reveal" style={{ ["--d" as string]: "0.24s" }}>
            <div className="stat">
              <b>35+</b>
              <span>Technologies</span>
            </div>
            <div className="stat">
              <b>5+</b>
              <span>Years Experience</span>
            </div>
            <div className="stat">
              <b>2</b>
              <span>App Platforms</span>
            </div>
            <div className="stat">
              <b>1</b>
              <span>Developer, End-to-End</span>
            </div>
          </div>
        </div>
      </section>
      <section className="skills-cats-section">
        <div className="container">
          <div className="skill-cats">
            {categories.map((category, index) => (
              <article key={category.title} className="skill-cat reveal" style={{ ["--d" as string]: `${(index % 3) * 0.06}s` }}>
                <span className={`cat-kicker ${category.color}`}>{category.kicker}</span>
                <h2>{category.title}</h2>
                <div className="skill-chips">
                  {category.chips.map((chip) => (
                    <span key={chip} className={category.core.includes(chip) ? "core" : undefined}>
                      {chip}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="cursive-note center reveal">and whatever the project demands next — I learn fast 🚀</p>
          <div className="skills-cta reveal">
            <h2>
              Have a project in mind<span className="dot">?</span>
            </h2>
            <p>App, website, CRM or something entirely new — tell me about it on WhatsApp and I&apos;ll reply with a plan &amp; quote.</p>
            <a className="btn btn-solid" href={whatsappLink("Hi Tushar! I saw your skills and I have a project in mind.")} target="_blank" rel="noopener noreferrer">
              WhatsApp Me
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
