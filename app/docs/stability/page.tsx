import type { Metadata } from "next";
import { DocsLayout } from "@/components/docs-layout";

export const metadata: Metadata = {
  title: "Stability and versioning",
  description: "AuthLint's documented stability contract for commands, rule IDs, policy configuration, output formats, and CI exit codes."
};

const contract = [
  ["CLI commands", "Existing commands are documented and versioned. New policy surfaces are additive until a release note says otherwise."],
  ["Rule IDs", "Finding IDs are stable identifiers for CI and review. A rule change should preserve the ID or document a migration."],
  ["Policy configuration", "JSON policy fields are explicit and schema-backed. Breaking field changes require migration guidance."],
  ["Output formats", "Terminal output is for people; JSON and SARIF are for automation. Machine-readable fields should not change casually."],
  ["Exit codes", "0 means success, 1 warnings, 2 validation failures, and 3 invalid configuration or runtime errors."],
  ["Security behavior", "Secure defaults, trust boundaries, and compatibility claims are documented in the repository's security model and ADRs."]
] as const;

export default function StabilityPage() {
  const jsonLd = { "@context": "https://schema.org", "@type": "TechArticle", headline: "AuthLint stability and versioning", description: metadata.description, url: "https://authlint.dev/docs/stability", author: { "@type": "Organization", name: "AuthLint", url: "https://authlint.dev" } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <DocsLayout eyebrow="Docs / Stability" title="A contract you can build CI around." intro="AuthLint is designed to become a dependable identity guardrail, not a tool that changes its meaning underneath a pipeline. These are the contracts we make explicit as the project approaches v1.0.">
      <h2>What stays stable</h2>
      <div className="overflow-hidden rounded-xl border border-line">
        <div className="grid grid-cols-[1fr_2fr] border-b border-line bg-panel px-5 py-3 font-mono text-xs uppercase tracking-[.12em] text-muted"><span>Surface</span><span>Contract</span></div>
        {contract.map(([surface, copy]) => <div key={surface} className="grid grid-cols-[1fr_2fr] border-b border-line bg-paper px-5 py-4 text-sm last:border-0"><strong className="font-medium text-ink">{surface}</strong><span className="text-muted">{copy}</span></div>)}
      </div>
      <h2>Versioning policy</h2>
      <p>Before v1.0, AuthLint may refine behavior as real usage and security research expose better defaults. Such changes should be deliberate, documented, and covered by regression tests. The project will call out changes that affect CI, policy files, diagnostics, or trust boundaries.</p>
      <p>At v1.0, the command map, rule IDs, configuration schemas, JSON/SARIF fields, and exit-code meanings become the stable core. New identity ecosystems—such as SAML, passkeys, AI agents, and MCP—will be additive only when their contracts are mature enough to support safely.</p>
      <h2>How to adopt safely</h2>
      <ul>
        <li>Pin the AuthLint release used by CI instead of tracking an unbounded branch.</li>
        <li>Keep policy files and sanitized fixture tokens in version control.</li>
        <li>Review release notes when upgrading, especially for rule or schema changes.</li>
        <li>Use JSON or SARIF when another system consumes the result.</li>
      </ul>
      <p>See the <a className="text-signal hover:underline" href="https://github.com/authlint/authlint/blob/main/docs/stability.md">source stability document</a> and the <a className="text-signal hover:underline" href="https://github.com/authlint/authlint/tree/main/decisions">architecture decisions</a> for the maintainer-level record.</p>
    </DocsLayout>
  </>;
}
