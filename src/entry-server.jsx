import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import Layout from "./components/Layout";
import { SITE_URL, absolute } from "./site.config";

export { SITE_URL };
export { routes, notFound } from "./routes";

const esc = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function renderPage(route) {
  const url = absolute(route.path);
  const head = [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    route.noindex ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="${url}" />`,
    route.path === "/" ? `<meta name="google-site-verification" content="ZOPn84m3bEJBXzNonz5C2A8xJyfyQ4XcRcaD1hpzkCM" />` : "",
    `<meta property="og:site_name" content="Isaac Makinde" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:type" content="${route.type || "website"}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${absolute(route.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:site" content="@isaacmakinde_" />`,
    `<meta name="twitter:creator" content="@isaacmakinde_" />`,
    route.ld.length
      ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": route.ld }).replace(/</g, "\\u003c")}</script>`
      : "",
  ].filter(Boolean).join("\n    ");
  return { head, html: renderToString(<StrictMode><Layout path={route.path}>{route.render()}</Layout></StrictMode>) };
}
