# DEPLOY.md — 1mxtushar.online

Next.js portfolio for **Tushar Sharma**. The site is a static export, so nginx still serves plain files. There is no Node server in production.

## Build

```bash
npm install
npm run build
```

`npm run build` writes the site to `out/`. Upload the **contents** of `out/` as the web root of `1mxtushar.online`. Do not upload the source folder itself.

## nginx

```nginx
server {
    listen 80;
    server_name 1mxtushar.online www.1mxtushar.online;
    root /var/www/1mxtushar.online;
    index index.html;

    # Old HTML URLs from the previous site
    location = /demos.html { return 301 /demos/; }
    location = /skills.html { return 301 /skills/; }
    location = /index.html { return 301 /; }

    # Client demo sites live under /demo/<slug>/
    location /demo/ {
        try_files $uri $uri/ =404;
    }

    location / {
        try_files $uri $uri/ $uri/index.html =404;
    }
}
```

HTTPS: `sudo certbot --nginx -d 1mxtushar.online -d www.1mxtushar.online`

## What Google and AdSense need

These files are generated into `out/` and must be on the live domain:

- `/sitemap.xml` — homepage, skills, demos, and every `/demo/<slug>/`
- `/robots.txt` — allows crawling and points at the sitemap
- `/ads.txt` — AdSense seller record for `pub-2933842304673306`
- The AdSense script `ca-pub-2933842304673306` is in the HTML of every page

After this build is live, open AdSense, tick **I've placed the code**, and click **Verify**. Verification reads the public site, so it fails until `out/` is deployed.

## Client demos

Each demo stays a self-contained folder. The portfolio links to `https://1mxtushar.online/demo/<slug>/`.

```
/var/www/1mxtushar.online/demo/
├── the-corner-stop/index.html
└── ...
```

To add a demo: upload its folder, add a row to `data/demos.json`, then rebuild and redeploy `out/`.

## DNS (Hostinger)

In hPanel → Domains → **1mxtushar.online** → DNS:

- `A` record for `@` → the server's public IP
- `A` record for `www` → the server's public IP
