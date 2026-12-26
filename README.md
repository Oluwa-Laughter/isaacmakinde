# Isaac Makinde

Software engineer in Lagos, Nigeria. Most people call me Laughter, because that is what Isaac means. I started in frontend and kept going: backends, smart contracts, privacy tools, and AI agents that have to ask first.

[![From interface to protocol. Isaac Makinde, software engineer](public/og/home.png)](https://isaacmakinde.xyz)

**[Portfolio](https://isaacmakinde.xyz)** · [Résumé](https://isaacmakinde.xyz/resume) · [LinkedIn](https://linkedin.com/in/isaacmakinde) · [X](https://x.com/isaacmakinde_) · [Telegram](https://t.me/isaacmakinde) · [Email](mailto:ismakinde@gmail.com)

## Selected work

| Project | What it does | Status |
| --- | --- | --- |
| [StealthBridge](https://isaacmakinde.xyz/work/stealthbridge) | Private cross-border stablecoin payments on Stellar | Live on Testnet |
| [PrigenFi](https://isaacmakinde.xyz/work/prigenfi) | Confidential DeFi that an AI agent proposes and you approve | Sepolia preview |
| [Zerynex](https://isaacmakinde.xyz/work/zerynex) | A privacy linter for Zcash transactions, in Rust, TypeScript, Python and Go | Released, v0.2.0 |
| [Zerant](https://isaacmakinde.xyz/work/zerant) | Credentials that share one fact at a time | Zcash testnet |
| [Kudex](https://isaacmakinde.xyz/work/kudex) | Signed quotes and settlement, with bounded agents | In development |

Each page says what works, what does not yet, and which network it runs on. On the frontend side: [Kanban](https://github.com/Oluwa-Laughter/kanban-task-management), [Klimate](https://github.com/Oluwa-Laughter/klimate), [iM-Store](https://github.com/Oluwa-Laughter/iM-store) and [Rock Paper Scissors](https://github.com/Oluwa-Laughter/rock-paper-scissors).

I also have [77 merged pull requests](https://isaacmakinde.xyz/open-source) across 41 repositories, including the Ethereum clients Besu and Erigon.

## What I work with

- **Frontend:** TypeScript, React, Next.js, Tailwind CSS, Framer Motion, TanStack Query
- **Smart contracts:** Solidity, Foundry, Rust, Soroban, Clarity, Viem, Wagmi
- **Backend and tooling:** Node.js, Axum, PostgreSQL, Supabase, MCP servers, GitHub Actions
- **Still learning:** zero-knowledge circuits, homomorphic encryption, account abstraction, Ethereum client internals

**Experience:** Frontend Engineer at Lumina and Komtal Business Consult, and freelance since 2023.

**Education:** B.Sc. Mathematics, Second Class (Upper Division), University of Lagos.

**Training:** Web3Bridge and Cyfrin Updraft, up to Advanced Foundry. My largest training build is [Name & Mint](https://github.com/Oluwa-Laughter/name-mint-price), an ENS and NFT app on an upgradeable Diamond.

---

## About this repository

The portfolio is React and Vite, with every page prerendered to static HTML. There is no framework server. The one dynamic piece is a Vercel Function for the contact form.

The mark on the home page scrambles and restores itself with an invertible matrix, a nod to my final-year project. The code is in [`src/components/CipherMark.jsx`](src/components/CipherMark.jsx).

### Run it

Needs Node 20 or later.

```bash
npm ci
npm run dev      # local development
npm run build    # client build, server build, then prerender into dist/
npm test         # contact API tests, then checks on the built HTML (run build first)
npm run lint
```

### Where things are

| Path | What it holds |
| --- | --- |
| `src/data/projects.js` | Case studies. Add an entry and it gets a page, a sitemap line and metadata |
| `src/data/profile.js` | Experience, education and skills |
| `src/data/contributions.json` | Merged pull requests |
| `src/routes.jsx` | Every page, with its title, description and structured data |
| `src/site.config.js` | The site's public address |
| `scripts/prerender.mjs` | Writes the HTML, sitemap, `robots.txt` and `llms.txt` |
| `scripts/og.mjs` | Draws the social cards. Run it after adding a case study |
| `src/pages/Home.jsx` | The home page, including the About story |
| `public/resume.html` | The résumé, with a print layout |

### Contact form

The form posts to `/api/contact`, a Vercel Function that validates the message and sends it through the [Resend](https://resend.com) HTTP API. The visitor's address becomes the Reply-To, so replying goes straight to them.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Server-side key. Never expose it through a `VITE_` variable |
| `RESEND_FROM_EMAIL` | A sender address approved in Resend |
| `CONTACT_TO_EMAIL` | Optional. Where messages go. Defaults to `ismakinde@gmail.com` |

If the first two are missing, the function answers `503 EMAIL_NOT_CONFIGURED` and the form falls back to FormSubmit. Local development always uses FormSubmit, so a test message sent from `npm run dev` is a real one. The function also checks the origin, limits message size and uses a honeypot field.

### Deploying

Vercel builds every branch and deploys `main` to production. See [`docs/domain-launch-checklist.md`](docs/domain-launch-checklist.md) for the domain and search engine steps.

## Copyright

© 2026 Isaac Makinde. All rights reserved. You are welcome to read the code and learn from it, but please do not copy the design, writing or photograph. The full terms are in [`LICENSE`](LICENSE), and the fonts and libraries I use are credited in [`THIRD_PARTY_NOTICES.md`](THIRD_PARTY_NOTICES.md).
