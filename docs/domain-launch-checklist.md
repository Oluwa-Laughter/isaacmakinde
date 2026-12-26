# Domain launch checklist

The site lives at `isaacmakinde.xyz`. The address is set once, in `src/site.config.js`, and can be overridden with a `VITE_SITE_URL` environment variable in Vercel. Canonical links, the sitemap, social tags and structured data all follow it.

## Done

- [x] `isaacmakinde.xyz` added to the Vercel project as the production domain.
- [x] `www.isaacmakinde.xyz` added, redirecting (308) to `isaacmakinde.xyz`.
- [x] DNS at NamesLink: an `A` record for `@` and a `CNAME` for `www`, using the exact values Vercel gave. The email records (`MX`, `TXT`, `mail`, `smtp`, `imap`, `pop3`) are separate. Leave them alone.

## After the new site is live

- [ ] Open `https://isaacmakinde.xyz` and `https://www.isaacmakinde.xyz`. Both should show a padlock, and `www` should land on the bare domain.
- [ ] In Vercel, open **Settings, Domains**, edit `isaacmakinde.vercel.app`, and redirect it to `isaacmakinde.xyz` with a 308. Do this only once the new domain loads.
- [ ] Send yourself a message through the contact form on the new domain.
- [ ] Check that `/robots.txt` and `/sitemap.xml` show the new domain.

## Search engines

- [ ] [Google Search Console](https://search.google.com/search-console): add a **Domain** property for `isaacmakinde.xyz`. Google gives you a `TXT` record. Add it at NamesLink with host `@`, next to the existing SPF record, not in place of it.
- [ ] Submit `https://isaacmakinde.xyz/sitemap.xml`.
- [ ] Use **URL Inspection** to request indexing for the home page and two or three case studies.
- [ ] [Bing Webmaster Tools](https://www.bing.com/webmasters): import the site from Search Console.
- [ ] Two weeks later, look at the **Pages** report for anything excluded, and confirm the old address is reported as a redirect.

## Links to update

- [ ] GitHub, LinkedIn, X and Telegram profiles, and your CV.
- [ ] The website field on this repository.

## Optional: send contact emails from the domain

Verify `isaacmakinde.xyz` in Resend, add the DNS records it asks for, then set `RESEND_FROM_EMAIL` to an address on the domain. A domain can only have one SPF record at `@`, so if Resend asks for one there, merge it with the existing record.
