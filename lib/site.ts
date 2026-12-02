export const site = {
  name: "Tushar Sharma",
  url: "https://1mxtushar.online",
  title: "Tushar Sharma — Full-Stack Developer | Websites that Win Customers",
  description:
    "Tushar Sharma builds cinematic websites for cafés, salons, clinics, gyms and other local businesses. Online booking, WhatsApp ordering, and premium design. Based in Noida, working across India.",
  email: "founder@1mxtushar.online",
  whatsapp: "917060398511",
  phoneDisplay: "+91 94560 66494",
  phoneTel: "+919456066494",
  instagram: "https://www.instagram.com/1mxtushar",
  x: "https://x.com/1MxTushar",
  adsenseClient: "ca-pub-2933842304673306",
  locale: "en_IN",
} as const;

export function whatsappLink(text: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}
