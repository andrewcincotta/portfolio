# Portfolio

Personal site for Andrew Cincotta: Computer Science + Finance at Northeastern (May 2027).
Next.js 16.5 (App Router, TypeScript), Tailwind CSS v4, self-hosted with Docker.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build      # production build; every page is prerendered
```

## Edit the content

All copy lives in `src/content/`. Components never hard-code text.

| File | What it holds |
| --- | --- |
| `site.ts` | Name, contact links, hero copy per lens, "Now" panel, About, skills ticker |
| `experience.ts` | Jobs and bullets (`[[14,000+]]` highlights a metric) |
| `projects.ts` | Project cards and the `/projects/<slug>` write-ups; order per lens |
| `education.ts` | Degree and course groups (`gpa` is hidden until you set it) |
| `skills.ts` | Skill groups |
| `activities.ts` | Clubs and leadership, certifications and honors |

### The lens

The home page exists three times, ordered for different readers:

- `/`: everything, finance first
- `/finance`: finance experience, skills and courses first; engineering items quieter
- `/engineering`: projects first, engineering items emphasized

`/?lens=finance` and `/?lens=engineering` redirect to those pages. Every bullet, course group,
skill group, club and credential has `tracks: ["finance" | "engineering"]`; that decides what each
lens emphasizes. Section order per lens is `SECTION_ORDER` in `src/lib/lens.ts`.

### Resume PDF

The resume is `public/resume.pdf`, served at `/resume.pdf`. To update it, overwrite that file
(keep the name) and redeploy; the Docker image copies `public/` at build time. The "Resume (PDF)"
button in the hero and the Resume card in Contact open it in a new tab, and they appear only while
the file exists (restart `npm run dev` or rebuild after adding or removing it).

### Portrait

The photo beside the name in the hero is `src/assets/portrait.png`. Replace it with any image
(same file name, or change the import in `src/content/site.ts`); it is cropped to a square around
the center. Its alt text is `portrait` in `src/content/site.ts`.

## Deploy (server, Docker, NPMplus)

The site is served at https://andrews.software; `www.andrews.software` redirects there.

1. **DNS:** `A` records for `andrews.software` and `www.andrews.software` point to the server's
   public IP. The router forwards TCP 80 and 443 (plus UDP 443 for HTTP/3) to the server.
2. **On the server:**

   ```bash
   git clone https://github.com/andrewcincotta/portfolio.git
   cd portfolio
   docker compose up -d --build
   curl -I http://127.0.0.1:3000      # expect HTTP/1.1 200 OK
   ```

3. **In NPMplus** (admin UI at `https://<server>:81`), add a proxy host:
   domains `andrews.software` and `www.andrews.software`, scheme `http`,
   forward to `127.0.0.1` port `3000`. On the SSL tab, request a Let's Encrypt certificate
   for both names and turn on Force SSL.
4. **To update later:** `git pull && docker compose up -d --build`

How it fits together:

- `docker-compose.yml` publishes the container on `127.0.0.1:3000` only. NPMplus runs with
  `network_mode: host`, so it can reach that address while the internet can't.
- Optional `.env` next to `docker-compose.yml`: `HOST_PORT` (if 3000 is taken), `BIND_ADDR`
  (the server's LAN IP, if NPMplus runs on another machine) and `SITE_URL`.
- `SITE_URL` (default `https://andrews.software`) is baked in at build time. It sets the
  canonical URLs, the sitemap and social cards, and the www-to-apex redirect in `next.config.ts`.
- `next.config.ts` sets `output: "standalone"`; the Dockerfile copies `.next/standalone`,
  `.next/static` and `public/` into a small Node image.

Without Docker:

```bash
SITE_URL=https://andrews.software npm run build
cp -r public .next/standalone/ && cp -r .next/static .next/standalone/.next/
PORT=3000 node .next/standalone/server.js
```

## Still to fill in

- [x] `public/resume.pdf`
- [ ] Club roles, dates and one-line descriptions (`src/content/activities.ts`)
- [ ] Date earned for Bloomberg Market Concepts (`src/content/activities.ts`)
- [ ] Course codes for the finance courses, if wanted (`src/content/education.ts`)
- [x] A headshot (`src/assets/portrait.png`, shown in the hero)
