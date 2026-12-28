/** Checks the built HTML in dist: metadata, structured data, headings, images and internal links. */
import { access, readFile, readdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const dist = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const problems = [];
const pages = new Map();

async function walk(dir, base = "") {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) await walk(join(dir, entry.name), base + entry.name + "/");
    else if (entry.name.endsWith(".html")) {
      const name = "/" + base + entry.name.replace(/\.html$/, "");
      pages.set(name === "/index" ? "/" : name, await readFile(join(dir, entry.name), "utf8"));
    }
  }
}
await walk(dist);

const one = (html, re) => (html.match(re) || [])[1];
const count = (html, re) => (html.match(re) || []).length;
const fileExists = (path) => access(join(dist, path)).then(() => true, () => false);
const robots = await readFile(join(dist, "robots.txt"), "utf8");
const site = one(robots, /Sitemap: (.+)\/sitemap\.xml/);
const sitemap = [...(await readFile(join(dist, "sitemap.xml"), "utf8")).matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);
const seen = { title: new Map(), description: new Map() };

for (const [path, html] of pages) {
  const bad = (text) => problems.push(`${path}: ${text}`);
  const isError = path === "/404";
  const title = one(html, /<title>(.*?)<\/title>/);
  const description = one(html, /<meta name="description" content="(.*?)"/);
  for (const [key, value] of Object.entries({ title, description })) {
    if (!value) bad(`missing ${key}`);
    else if (seen[key].has(value)) bad(`same ${key} as ${seen[key].get(value)}`);
    else seen[key].set(value, path);
  }
  const shown = (text = "") => text.replace(/&(amp|quot|lt);/g, "x").length;
  if (shown(title) > 60) bad(`title is ${shown(title)} characters, search results cut it at about 60`);
  if (shown(description) > 160) bad(`description is ${shown(description)} characters, the limit is 160`);
  if (!/<html lang="en"/.test(html)) bad("missing lang");
  if (count(html, /<h1[ >]/g) !== 1) bad(`has ${count(html, /<h1[ >]/g)} h1 elements`);
  if (/<!--(head|app)-->|%SITE_/.test(html)) bad("has an unfilled placeholder");
  if (/\u2014/.test(html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ""))) bad("contains an em dash");

  const canonical = one(html, /<link rel="canonical" href="(.*?)"/);
  const address = site + path;
  if (isError) {
    if (!/name="robots" content="noindex"/.test(html)) bad("should be noindex");
    if (sitemap.includes(address)) bad("should not be in the sitemap");
  } else {
    if (canonical !== address) bad(`canonical is ${canonical}, expected ${address}`);
    if (!sitemap.includes(address)) bad("missing from the sitemap");
  }
  const image = one(html, /<meta property="og:image" content="(.*?)"/);
  if (!image?.startsWith(site) || !(await fileExists(image.slice(site.length)))) bad(`social image not found: ${image}`);

  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { bad("structured data is not valid JSON"); }
  }
  for (const [tag] of html.matchAll(/<img [^>]*>/g)) {
    if (!/ alt=/.test(tag)) bad(`image without alt: ${tag.slice(0, 80)}`);
    if (!/ width=/.test(tag) || !/ height=/.test(tag)) bad(`image without size: ${tag.slice(0, 80)}`);
    const src = one(tag, / src="(\/.*?)"/);
    if (src && !(await fileExists(src))) bad(`image not found: ${src}`);
  }
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"]*|#[^"]*)"/g)) {
    const [target, hash] = href.split("#");
    const page = pages.get(target || path);
    if (!page) bad(`dead link: ${href}`);
    else if (hash && !page.includes(`id="${hash}"`)) bad(`missing anchor: ${href}`);
  }
}
for (const url of sitemap) if (!pages.has(url.slice(site.length))) problems.push(`sitemap lists a page that does not exist: ${url}`);

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`${pages.size} pages checked for ${site}. No problems found.`);
