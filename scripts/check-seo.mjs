import fs from "fs";

for (const file of ["out/index.html", "out/demos/index.html", "out/skills/index.html"]) {
  const html = fs.readFileSync(file, "utf8");
  const canon = html.match(/rel="canonical" href="([^"]+)"/);
  const title = html.match(/<title>([^<]+)/);
  const desc = html.match(/name="description" content="([^"]+)/);
  console.log(file, {
    canon: canon?.[1],
    title: title?.[1],
    ads: html.includes("ca-pub-7933042304673306"),
    ld: (html.match(/application\/ld\+json/g) || []).length,
    h1: (html.match(/<h1/g) || []).length,
    demos: (html.match(/1mxtushar\.online\/demo\//g) || []).length,
    desc: (desc?.[1] || "").slice(0, 90),
  });
}
