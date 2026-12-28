import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/code-block";
import { getBlogPost, blogPosts } from "@/lib/blog";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    keywords: post.keywords,
    authors: [{ name: "AuthLint" }],
    alternates: { canonical: `https://authlint.dev/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, url: `https://authlint.dev/blog/${post.slug}`, publishedTime: post.date, modifiedTime: post.updated, section: post.category, tags: post.keywords }
  };
}

function jsonLdScript(value: unknown) {
  return { __html: JSON.stringify(value).replace(/</g, "\\u003c") };
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    mainEntityOfPage: `https://authlint.dev/blog/${post.slug}`,
    author: { "@type": "Organization", name: "AuthLint", url: "https://authlint.dev" },
    publisher: { "@type": "Organization", name: "AuthLint", url: "https://authlint.dev" },
    keywords: post.keywords.join(", ")
  };
  const faqJsonLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: post.faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })) };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(articleJsonLd)} />
    <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(faqJsonLd)} />
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <article className="mx-auto max-w-3xl">
        <div className="font-mono text-xs uppercase tracking-[.15em] text-signal">{post.category}</div>
        <h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-.055em] text-ink sm:text-6xl">{post.title}</h1>
        <p className="mt-6 text-xl leading-8 text-muted">{post.answer}</p>
        <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-y border-line py-4 font-mono text-xs text-muted"><time dateTime={post.date}>Published {post.date}</time><time dateTime={post.updated}>Updated {post.updated}</time><span>{post.readingTime}</span></div>
        <div className="prose-authlint mt-12">
          {post.sections.map((section) => <section key={section.heading}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
            {section.code && <div className="my-8"><CodeBlock title={section.code.title} language={section.code.language} code={section.code.value} /></div>}
          </section>)}
          <section>
            <h2>Frequently asked questions</h2>
            {post.faqs.map((faq) => <div key={faq.question}><h3>{faq.question}</h3><p>{faq.answer}</p></div>)}
          </section>
        </div>
      </article>
    </div>
  </>;
}
