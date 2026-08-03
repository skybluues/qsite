# skybluues

Personal brand site built with Astro. Content is decoupled from the framework: update files under `content/` to change what the site shows.

UI chrome and project docs are in English. Files under `content/` can be written in English, Chinese, or mixed — Markdown and YAML accept Unicode with no extra setup. Chinese fonts are included so CJK text renders well.

## Run locally

```sh
npm install
npm run dev
```

Open the URL shown in the terminal (default `http://localhost:4321`).

| Command | Action |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Build the site to `dist/` |
| `npm run preview` | Preview the production build |

## Update content (no code changes)

Edit files under `content/` at the repo root:

| Goal | File |
| --- | --- |
| Site name, tagline, social links | `content/site.yaml` |
| Home page about text | `content/about.md` |
| Project list | `content/projects/*.md` (add, edit, or remove files) |
| Blog posts | `content/posts/*.md` (filename becomes the URL slug) |

Example: create `content/posts/my-note.md` with frontmatter and body; after deploy it is available at `/blog/my-note/`.

Project Markdown fields: `title`, `description`, `url`, `date`, optional `tags`.  
Blog Markdown fields: `title`, `description`, `date`.

Validate locally with `npm run build`. With hosting connected, `git push` deploys the update.

## Change layout / design

| Goal | Where |
| --- | --- |
| Nav, footer, fonts | `src/layouts/BaseLayout.astro` |
| Colors, typography, spacing | `src/styles/global.css` |
| Home page structure | `src/pages/index.astro` |
| Projects / blog pages | `src/pages/projects/`, `src/pages/blog/` |
| Content field schemas | `src/content.config.ts` |

## Deploy to Cloudflare Pages

1. Push this repo to GitHub.
2. Open [Cloudflare Pages](https://pages.cloudflare.com/) and connect the repository.
3. Build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Save and wait for the first build. Later pushes redeploy automatically.

Vercel or Netlify work the same way (`npm run build`, output `dist`). A custom domain is optional.

## Project structure

```text
content/                 ← edit here to update site content
  site.yaml
  about.md
  projects/
  posts/
src/
  content.config.ts      ← content field schemas
  layouts/               ← page shell
  pages/                 ← routes
  styles/                ← styles
public/                  ← static assets (e.g. favicon)
```
