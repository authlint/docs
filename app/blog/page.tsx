import type { Metadata } from "next";
import Link from "next/link";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Identity security guides",
  description: "Practical, framework-agnostic guides to JWT, OAuth, OIDC, authorization, and identity security in CI."
};

export default function BlogPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "AuthLint identity security guides",
    description: metadata.description,
    url: "https://authlint.dev/blog",
    publisher: { "@type": "Organization", name: "AuthLint", url: "https://authlint.dev" },
    blogPost: blogPosts.map((post) => ({ "@type": "BlogPosting", headline: post.title, url: `https://authlint.dev/blog/${post.slug}`, datePublished: post.date, dateModified: post.updated, description: post.description }))
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="max-w-3xl">
        <div className="font-mono text-xs uppercase tracking-[.15em] text-lime">AuthLint / Guides</div>
        <h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-.055em] text-ink sm:text-6xl">Identity security answers for developers.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Short, practical explanations of the identity mistakes that surface in code review, CI, and production incidents.</p>
      </div>
      <div className="mt-16 grid gap-4 lg:grid-cols-3">
        {blogPosts.map((post, index) => <Link key={post.slug} href={`/blog/${post.slug}`} className="group rounded-2xl border border-line bg-panel p-7 transition hover:border-muted">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[.12em] text-muted"><span className="text-lime">{post.category}</span><span>{post.readingTime}</span></div>
          <h2 className="mt-12 text-2xl font-medium leading-tight tracking-[-.03em] text-ink group-hover:text-lime">{post.title}</h2>
          <p className="mt-4 text-sm leading-7 text-muted">{post.description}</p>
          <div className="mt-8 text-sm font-semibold text-lime">Read the guide ↗</div>
          <div className="mt-8 border-t border-line pt-4 font-mono text-xs text-muted">Answer-first security research / 0{index + 1}</div>
        </Link>)}
      </div>
    </div>
  </>;
}
