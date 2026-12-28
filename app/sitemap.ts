import type { MetadataRoute } from "next";
import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap { const base = "https://authlint.dev"; const pages = ["", "/docs", "/docs/getting-started", "/docs/configuration", "/docs/security", "/docs/stability", "/rules", "/roadmap", "/blog", "/faq", "/compatibility"].map((path) => ({ url: `${base}${path}`, lastModified: new Date("2026-12-27") })); const posts = blogPosts.map((post) => ({ url: `${base}/blog/${post.slug}`, lastModified: new Date(post.updated) })); return [...pages, ...posts]; }
