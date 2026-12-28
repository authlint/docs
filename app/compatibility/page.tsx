import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Provider compatibility",
  description: "See the JWT and JWKS shapes AuthLint tests, including RSA rotation, EC P-256 keys, kid selection, issuer, audience, and algorithm validation.",
  alternates: { canonical: "https://authlint.dev/compatibility" },
  keywords: ["JWT provider compatibility", "JWKS key rotation", "RSA RS256 JWT", "EC ES256 JWT", "AuthLint provider compatibility"]
};

const coverage = [
  ["RSA signing keys", "RS256", "kid, alg, use, optional x5c metadata, and multi-key rotation"],
  ["EC signing keys", "ES256 / P-256", "Explicit curve and public coordinates in a provider-shaped JWKS"],
  ["Key selection", "kid", "Selecting the trusted signing key from a rotating, multi-key JWKS"],
  ["JWT policy", "iss / aud / exp", "Issuer equality, audience matching, expiry, required claims, and clock skew"],
  ["Algorithm policy", "Allowed list", "Explicit asymmetric algorithms; unsupported and alg=none cases fail safely"]
];

export default function CompatibilityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "AuthLint provider compatibility",
    description: metadata.description,
    url: "https://authlint.dev/compatibility",
    author: { "@type": "Organization", name: "AuthLint", url: "https://authlint.dev" },
    about: ["JWT", "JWKS", "OIDC", "identity security"]
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="max-w-3xl">
        <div className="font-mono text-xs uppercase tracking-[.15em] text-signal">AuthLint / Compatibility</div>
        <h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-.055em] text-ink sm:text-6xl">Provider-shaped tests, not vendor theater.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">AuthLint tests the JWT and JWKS shapes identity providers emit. That makes compatibility concrete without claiming to certify a vendor or requiring a live tenant.</p>
      </div>

      <section className="mt-16 max-w-5xl border-t border-line">
        <div className="grid grid-cols-1 gap-2 border-b border-line bg-ink px-5 py-4 font-mono text-xs uppercase tracking-[.12em] text-[#c4e0e1] sm:grid-cols-[1.1fr_.8fr_2fr] sm:gap-0 sm:px-7">
          <span>Surface</span><span>Shape</span><span>Evidence covered</span>
        </div>
        {coverage.map(([surface, shape, evidence]) => <div key={surface} className="grid grid-cols-1 gap-2 border-b border-line bg-white px-5 py-5 text-sm sm:grid-cols-[1.1fr_.8fr_2fr] sm:gap-0 sm:px-7">
          <strong className="font-medium text-ink">{surface}</strong><code className="text-signal">{shape}</code><span className="text-muted">{evidence}</span>
        </div>)}
      </section>

      <section className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-[1fr_1fr]">
        <div>
          <div className="font-mono text-xs uppercase tracking-[.15em] text-signal">Deterministic regression coverage</div>
          <h2 className="mt-4 text-3xl font-medium leading-tight tracking-[-.04em] text-ink">Repeatable without a network or secret.</h2>
          <p className="mt-5 text-base leading-8 text-muted">The compatibility suite uses sanitized, provider-shaped fixtures on every change. It covers RSA rotation metadata, EC P-256 keys, `kid` selection, malformed tokens, expiry, claims, issuer, audience, and algorithm failures.</p>
          <Link className="mt-6 inline-block text-sm font-semibold text-signal hover:underline" href="https://github.com/authlint/authlint/tree/main/internal/jwtcheck/testdata/providers">Read the fixtures ↗</Link>
        </div>
        <div className="border-l-4 border-warning bg-[#fff8e8] p-7">
          <h2 className="text-xl font-medium text-ink">What this page does not claim</h2>
          <p className="mt-3 text-sm leading-7 text-muted">A provider-shaped fixture is not vendor certification. Live tenants change, tokens expire, and endpoint behavior varies by configuration. Use a disposable development tenant for optional smoke tests, then reduce any useful result to a sanitized deterministic regression test.</p>
        </div>
      </section>

      <section className="mt-16 border-t-4 border-signal bg-panel p-7 sm:p-9">
        <h2 className="text-2xl font-medium tracking-[-.03em] text-ink">Have a provider-shaped edge case?</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">Report the algorithm, JWK key type, `kid` behavior, issuer and audience shape, AuthLint version, and sanitized reproduction. Never include a live token, private key, client secret, or tenant identifier.</p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
          <a className="text-signal hover:underline" href="https://github.com/authlint/authlint/issues/new/choose">Open a compatibility report ↗</a>
          <Link className="text-signal hover:underline" href="/faq">Read the FAQ ↗</Link>
        </div>
      </section>
    </div>
  </>;
}
