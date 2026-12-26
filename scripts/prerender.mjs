/**
 * Runs after the client and server builds. Renders every route to static HTML
 * so search engines and link previews get full pages, then writes the sitemap,
 * robots.txt and llms.txt from the same route list.
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const server = join(root, ".ssr");

const { renderPage, routes, notFound, SITE_URL } = await import(pathToFileURL(join(server, "entry-server.js")));
const template = await readFile(join(dist, "index.html"), "utf8");

for (const route of [...routes, notFound]) {
  const { head, html } = renderPage(route);
  const page = template.replace("<!--head-->", () => head).replace("<!--app-->", () => html);
  const file = join(dist, route.path === "/" ? "index.html" : route.path.slice(1) + ".html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, page);
}

// The résumé is a hand-written page, so give it the configured address too.
const resume = join(dist, "resume.html");
await writeFile(resume, (await readFile(resume, "utf8")).replaceAll("%SITE_URL%", SITE_URL).replaceAll("%SITE_HOST%", new URL(SITE_URL).host));

const urls = [...routes.map((r) => r.path), "/resume"].map((p) => `  <url><loc>${SITE_URL}${p === "/" ? "/" : p}</loc></url>`);
await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);
await writeFile(join(dist, "llms.txt"), `# Isaac Makinde\n\n> ${routes[0].description}\n\n## Pages\n\n${routes.map((r) => `- [${r.title.split(" | ")[0]}](${SITE_URL}${r.path}): ${r.description}`).join("\n")}\n- [Résumé](${SITE_URL}/resume): Experience, technical skills and selected projects.\n`);
await rm(server, { recursive: true, force: true });
console.log(`Prerendered ${routes.length + 1} pages for ${SITE_URL}`);
