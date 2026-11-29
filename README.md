# bram.money

Personal site, built with [Astro](https://astro.build). Content and code are kept apart:

```
content/          ← everything you write (plain Markdown, works as an Obsidian vault)
  home.md         ← homepage intro, work history, links
  blog/*.md       ← one file per post
src/              ← code: layouts, pages, styles
```

## Writing a post

Add a file to `content/blog/`, e.g. `content/blog/my-post.md`:

```md
---
title: My post
date: 2026-12-01
---

Text goes here.
```

The file name becomes the URL (`/blog/my-post/`). Add `draft: true` to hide a post. Push to `main` and Cloudflare Pages rebuilds the site automatically.

## Local dev

```sh
npm install
npm run dev     # http://localhost:4321
npm run build   # outputs to dist/
```

## Deploy

Cloudflare Pages, connected to this repo:
- Build command: `npm run build`
- Output directory: `dist`
