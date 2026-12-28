import type { Metadata } from "next";
import { DocsLayout } from "@/components/docs-layout";

export const metadata: Metadata = {
  title: "Security model",
  description: "AuthLint trust boundaries, network behavior, algorithm policy, and security scope."
};

export default function SecurityModelPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "AuthLint security model",
    description: metadata.description,
    url: "https://authlint.dev/docs/security",
    author: { "@type": "Organization", name: "AuthLint", url: "https://authlint.dev" }
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <DocsLayout eyebrow="Docs / Security model" title="Know what AuthLint trusts." intro="AuthLint makes identity policy reviewable without becoming a hosted token service. These boundaries describe what the CLI accepts, what it can contact, and what it deliberately does not claim to verify.">
      <h2>Trust boundaries</h2>
      <ul>
        <li>JWT input is untrusted data and is not logged by default.</li>
        <li>Local JWKS files are trusted configuration inputs and should be protected like other security configuration.</li>
        <li>Remote JWKS URLs are opt-in network access; configure only trusted HTTPS endpoints.</li>
        <li>AuthLint does not follow token-controlled <code>jku</code>, <code>x5u</code>, or other key URLs.</li>
        <li>Only explicitly configured asymmetric algorithms are accepted by default.</li>
      </ul>

      <h2>Network behavior</h2>
      <p>Use a local JWKS file for deterministic offline checks when practical. A policy that uses <code>jwks_url</code> intentionally introduces network behavior and should account for availability, TLS, and key rotation outside the token itself.</p>

      <h2>What a successful result means</h2>
      <p>AuthLint validates a JWT against the policy supplied by the user. A successful result means the artifact satisfied that explicit policy; it does not authenticate the person running the tool and it is not a substitute for application security review.</p>

      <h2>Current scope</h2>
      <p>Algorithm-confusion research, JKU abuse, key injection, source-code analysis, and unrestricted runtime inspection are outside the current release scope. OIDC discovery and OAuth endpoint inspection are bounded, explicit policy surfaces rather than a general endpoint scanner.</p>

      <div className="mt-8 rounded-xl border border-warning/30 bg-warning/5 p-5 text-sm leading-6 text-warning">Never include production tokens, private keys, client secrets, or tenant credentials in issues, fixtures, screenshots, or CI logs.</div>
    </DocsLayout>
  </>;
}
