import { blogPosts } from "@/lib/blog";

export const dynamic = "force-static";

function escapeXML(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}

export function GET() {
  const items = blogPosts.map((post) => `
    <item>
      <title>${escapeXML(post.title)}</title>
      <link>https://authlint.dev/blog/${post.slug}</link>
      <guid isPermaLink="true">https://authlint.dev/blog/${post.slug}</guid>
      <description>${escapeXML(post.description)}</description>
      <pubDate>${new Date(`${post.date}T00:00:00Z`).toUTCString()}</pubDate>
      <category>${escapeXML(post.category)}</category>
    </item>`).join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>AuthLint identity security guides</title>
    <link>https://authlint.dev/blog</link>
    <description>Practical guides to JWT, OAuth, OIDC, authorization, and identity security in CI.</description>
    <language>en-us</language>${items}
  </channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
