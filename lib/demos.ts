import raw from "@/data/demos.json";

export type Demo = {
  city: string;
  name: string;
  niche: string;
  slug: string;
  tagline: string;
};

export const demos = raw as Demo[];
export const demoCount = demos.length;
export const nicheCount = new Set(demos.map((demo) => demo.niche)).size;

export function demoUrl(slug: string) {
  return `https://1mxtushar.online/demo/${slug}/`;
}
