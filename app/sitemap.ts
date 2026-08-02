import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap { const base = "https://authlint.dev"; return ["", "/docs", "/docs/getting-started", "/docs/configuration", "/roadmap"].map((path) => ({ url: `${base}${path}`, lastModified: new Date() })); }
