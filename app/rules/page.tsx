import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rule catalog",
  description: "The AuthLint rule catalog: stable JWT, OAuth, authorization, and session security diagnostics with default results.",
  alternates: { canonical: "https://authlint.dev/rules" },
  keywords: ["JWT validation rules", "OAuth security checks", "authorization policy checks", "session security rules", "AuthLint rules"]
};

type Rule = { id: string; finding: string; result: string };

const groups: { id: string; title: string; command: string; intro: string; rules: Rule[] }[] = [
  {
    id: "jwt",
    title: "JWT validation rules",
    command: "authlint --token-file TOKEN --config CONFIG",
    intro: "Validate the token signature, algorithm, required claims, lifetime, issuer, audience, and key selection.",
    rules: [
      ["JWT001", "JWT validation failed or token is malformed", "Failure"],
      ["JWT002", "Signature could not be verified", "Failure"],
      ["JWT003", "Missing issuer claim", "Warning"],
      ["JWT004", "Missing audience claim", "Warning"],
      ["JWT005", "alg=none", "Failure"],
      ["JWT006", "Unsupported signing algorithm", "Failure"],
      ["JWT007", "Token is expired", "Failure"],
      ["JWT008", "Invalid issuer", "Failure"],
      ["JWT009", "Invalid audience", "Failure"],
      ["JWT010", "Missing expiration claim", "Warning, or failure when required"],
      ["JWT011", "Excessive clock skew", "Warning"],
      ["JWT012", "Signing key was not found for the token's kid", "Failure"]
    ].map(([id, finding, result]) => ({ id, finding, result }))
  },
  {
    id: "oauth",
    title: "OAuth policy rules",
    command: "authlint oauth check --config FILE",
    intro: "Review redirect URIs, response types, grants, PKCE, transport security, and confidential-client authentication.",
    rules: [
      ["OAUTH001", "OAuth endpoint is missing", "Warning"],
      ["OAUTH002", "OAuth endpoint or redirect URI is not HTTPS", "Failure"],
      ["OAUTH003", "Redirect URI contains a wildcard", "Failure"],
      ["OAUTH004", "Redirect URI is invalid or contains a fragment", "Failure"],
      ["OAUTH005", "Implicit response type is enabled", "Failure"],
      ["OAUTH006", "Implicit or password grant is enabled", "Failure"],
      ["OAUTH007", "Authorization code response type is not configured", "Warning"],
      ["OAUTH008", "PKCE is not required for a public client", "Failure"],
      ["OAUTH009", "PKCE S256 is not enabled", "Failure"],
      ["OAUTH010", "Confidential client lacks token endpoint authentication", "Failure"]
    ].map(([id, finding, result]) => ({ id, finding, result }))
  },
  {
    id: "authorization",
    title: "Authorization policy rules",
    command: "authlint authz check --config FILE",
    intro: "Check role names, permissions, inheritance, assignments, wildcards, and the effective access model.",
    rules: [
      ["AUTHZ001", "Role has no name", "Failure"],
      ["AUTHZ002", "Duplicate role name", "Failure"],
      ["AUTHZ003", "Empty permission", "Warning"],
      ["AUTHZ004", "Duplicate permission", "Warning"],
      ["AUTHZ005", "Inherited role does not exist", "Failure"],
      ["AUTHZ006", "Role inheritance cycle", "Failure"],
      ["AUTHZ007", "Default role does not exist", "Failure"],
      ["AUTHZ008", "Assigned role does not exist", "Failure"],
      ["AUTHZ009", "Incomplete role assignment", "Warning"],
      ["AUTHZ010", "Wildcard permission", "Warning"],
      ["AUTHZ011", "Role grants no permissions", "Warning"]
    ].map(([id, finding, result]) => ({ id, finding, result }))
  },
  {
    id: "session",
    title: "Session security rules",
    command: "authlint session check --config FILE",
    intro: "Review cookie flags, timeout boundaries, session rotation, logout invalidation, and CSRF protection.",
    rules: [
      ["SESSION001", "Session cookie is not Secure", "Failure"],
      ["SESSION002", "Session cookie is not HttpOnly", "Failure"],
      ["SESSION003", "SameSite is not configured", "Warning"],
      ["SESSION004", "SameSite=None cookie is not Secure", "Failure"],
      ["SESSION005", "Session cookie domain is broad", "Warning"],
      ["SESSION006", "Idle timeout is missing or long", "Failure or warning"],
      ["SESSION007", "Absolute timeout is missing or long", "Failure or warning"],
      ["SESSION008", "Absolute timeout is shorter than idle timeout", "Failure"],
      ["SESSION009", "Session ID is not rotated on login", "Failure"],
      ["SESSION010", "Session ID is not rotated on privilege change", "Warning"],
      ["SESSION011", "Logout does not invalidate the session", "Failure"],
      ["SESSION012", "CSRF protection is not required", "Failure"]
    ].map(([id, finding, result]) => ({ id, finding, result }))
  }
];

export default function RulesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "AuthLint rule catalog",
    description: metadata.description,
    url: "https://authlint.dev/rules",
    isPartOf: { "@type": "WebSite", name: "AuthLint", url: "https://authlint.dev" },
    about: groups.map((group) => ({ "@type": "DefinedTermSet", name: group.title, hasDefinedTerm: group.rules.map((rule) => ({ "@type": "DefinedTerm", name: rule.id, description: rule.finding })) }))
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="max-w-3xl">
        <div className="font-mono text-xs uppercase tracking-[.15em] text-signal">AuthLint / Rule catalog</div>
        <h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-.055em] text-ink sm:text-6xl">Identity checks with stable names.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Every AuthLint finding has a stable rule ID and a clear result. Use this catalog to understand what the CLI checks, why a finding matters, and which policy surface emitted it.</p>
      </div>
      <div className="mt-12 border-l-4 border-signal bg-panel p-5 text-sm leading-7 text-muted sm:p-6">
        <p><span className="font-semibold text-ink">Diagnostic contract:</span> rule IDs are intended to remain stable once released. Advanced attacks such as algorithm confusion, JKU abuse, and key injection are not claimed to be covered by the current catalog.</p>
        <p className="mt-3">AuthLint warns when configured clock skew exceeds 300 seconds. Fix clock synchronization instead of compensating with a large validation window.</p>
      </div>
      <div className="mt-16 space-y-12">
        {groups.map((group) => <section key={group.id} id={group.id} className="scroll-mt-24">
          <div className="mb-5 flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div><h2 className="text-2xl font-medium tracking-[-.03em] text-ink">{group.title}</h2><p className="mt-2 max-w-2xl text-sm leading-6 text-muted">{group.intro}</p></div>
            <code className="shrink-0 border border-signal/30 bg-paper px-3 py-2 font-mono text-[11px] text-signal">{group.command}</code>
          </div>
          <div className="overflow-hidden border border-line bg-paper">
            <table className="w-full text-left text-sm"><thead className="border-b border-[#34616b] bg-ink text-xs uppercase tracking-[.12em] text-[#c4e0e1]"><tr><th className="px-4 py-3 font-medium sm:px-5">Rule</th><th className="px-4 py-3 font-medium sm:px-5">Finding</th><th className="px-4 py-3 font-medium sm:px-5">Default result</th></tr></thead><tbody className="divide-y divide-line">{group.rules.map((rule) => <tr id={rule.id} key={rule.id}><td className="whitespace-nowrap px-4 py-4 font-mono text-xs font-semibold text-signal sm:px-5">{rule.id}</td><td className="px-4 py-4 text-ink sm:px-5">{rule.finding}</td><td className="px-4 py-4 text-muted sm:px-5">{rule.result}</td></tr>)}</tbody></table>
          </div>
        </section>)}
      </div>
      <div className="mt-16 border-t border-line pt-6 text-sm leading-7 text-muted"><p>OIDC inspection validates provider metadata and returns exit code 3 for runtime or trust-boundary errors; it does not currently emit finding IDs.</p><p className="mt-3">For remediation details and configuration examples, read the <a className="text-signal hover:underline" href="https://github.com/authlint/authlint/blob/main/docs/rules.md">source rule contract ↗</a> and <a className="text-signal hover:underline" href="/docs/configuration">configuration guide ↗</a>.</p></div>
    </div>
  </>;
}
