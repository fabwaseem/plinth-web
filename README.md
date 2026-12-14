# Plinth website

The marketing and download site for [Plinth](https://github.com/fabwaseem/plinth), a free desktop downloader for YouTube and 2000+ other sites.

**Live:** https://plinth.fabwaseem.com

The site detects the visitor's operating system, points to the right installer from the latest GitHub release, and lists the Winget, Scoop and Homebrew install commands. It also serves the privacy, terms, license and support pages, plus a sitemap, robots file, Open Graph images and a `/api/health` endpoint.

## Related repositories

- [plinth](https://github.com/fabwaseem/plinth): the desktop app (Electron)
- [homebrew-plinth](https://github.com/fabwaseem/homebrew-plinth): Homebrew cask
- [scoop-bucket](https://github.com/fabwaseem/scoop-bucket): Scoop manifest
- [plinth-runtime-binaries](https://github.com/fabwaseem/plinth-runtime-binaries): signed yt-dlp catalog the app verifies before updating

## Tech stack

Next.js (App Router), React, Tailwind CSS, `next-themes`, Phosphor icons. Built with Bun and shipped as a standalone Node server (Dockerfile included) or on Vercel.

## Quick start

```bash
bun install
bun run dev      # http://localhost:3000
bun run build
bun run start    # standalone server
bun run lint
```

No environment variables are required.

## Deploy

The production site runs on Vercel at `plinth.fabwaseem.com`. The included `Dockerfile` and `nixpacks.toml` build the same app as a standalone server for any container host; the container exposes `/api/health` for health checks.

## License

[MIT](LICENSE)

Built by [Waseem Anjum](https://fabwaseem.com)
