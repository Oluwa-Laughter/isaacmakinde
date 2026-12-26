/**
 * The one place that knows the public address of the site.
 * Canonical URLs, the sitemap, Open Graph tags and structured data all read it.
 * To move domains, change the fallback here or set VITE_SITE_URL in Vercel.
 */
export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://isaacmakinde.xyz").replace(/\/+$/, "");

export const absolute = (path = "/") => SITE_URL + (path === "/" ? "/" : path);
