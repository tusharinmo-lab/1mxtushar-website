import { demoUrl, demos } from "@/lib/demos";
import { site } from "@/lib/site";

export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: "en-IN",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      jobTitle: "Full-Stack Developer",
      email: site.email,
      telephone: site.phoneTel,
      image: `${site.url}/assets/images/logo.png`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      sameAs: [site.instagram, site.x],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${site.url}/#business`,
      name: "Tushar Sharma — Websites for Local Businesses",
      url: site.url,
      image: `${site.url}/assets/images/logo.png`,
      description: site.description,
      email: site.email,
      telephone: site.phoneTel,
      areaServed: { "@type": "Country", name: "India" },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Noida",
        addressRegion: "Uttar Pradesh",
        addressCountry: "IN",
      },
      founder: { "@id": `${site.url}/#person` },
      knowsAbout: [
        "Full-Stack Development",
        "Mobile Apps (iOS & Android)",
        "AI Automations & Chatbots",
        "LiveKit & WebRTC Calling",
        "Live Streaming Platforms",
        "CRM & Custom Software",
        "Games & Multiplayer Apps",
        "Business Websites & SaaS",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Full-Stack Web, Mobile, AI & Real-Time Services",
        itemListElement: [
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Mobile Apps (Flutter & React Native)" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Automations, Chatbots & RAG Agents" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "LiveKit & WebRTC Calling / Live Streaming" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "CRM, ERP & Custom Business Software" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "2D/3D Games & Multiplayer Apps" } },
          { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Websites, E-Commerce & SaaS" } },
        ],
      },
    },
  ],
};

export const demoListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Demo websites by Tushar Sharma",
  numberOfItems: demos.length,
  itemListElement: demos.map((demo, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: demo.name,
    description: `${demo.tagline} ${demo.city}.`,
    url: demoUrl(demo.slug),
  })),
};
