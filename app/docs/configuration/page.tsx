import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { DocsLayout } from "@/components/docs-layout";

export const metadata: Metadata = {
  title: "JWT configuration",
  description: "Configure AuthLint JWT issuer, audience, JWKS, algorithms, required claims, and clock skew policies."
};

const policyFields = [
  ["issuer", "Expected issuer value."],
  ["audiences", "One or more accepted audience values."],
  ["jwks_file / jwks_url", "Exactly one public JSON Web Key Set source."],
  ["allowed_algorithms", "Algorithms accepted by the policy."],
  ["required", "Claims that must be present."],
  ["clock_skew_seconds", "Allowed validation window for clock differences."]
] as const;

export default function ConfigurationPage() {
  return <DocsLayout eyebrow="Docs / Configuration" title="Make the expected policy explicit." intro="AuthLint v0.9.5 uses JSON configuration to describe the identity policy against which a JWT is validated. JSON Schemas are available for editor completion and review.">
    <h2>Example configuration</h2>
    <CodeBlock title="authlint.json" language="json" code={`{
  "$schema": "https://raw.githubusercontent.com/authlint/authlint/main/schemas/authlint.schema.json",
  "issuer": "https://issuer.example",
  "audiences": ["my-service"],
  "jwks_file": "./jwks.json",
  "allowed_algorithms": ["RS256", "ES256"],
  "required": {
    "exp": true,
    "iss": true,
    "aud": true
  },
  "clock_skew_seconds": 30
}`} />

    <h2>Policy fields</h2>
    <div className="overflow-hidden rounded-xl border border-line">
      <div className="grid grid-cols-[1fr_2fr] border-b border-line bg-panel px-5 py-3 font-mono text-xs uppercase tracking-[.12em] text-muted"><span>Field</span><span>Purpose</span></div>
      {policyFields.map(([field, copy]) => <div key={field} className="grid grid-cols-[1fr_2fr] border-b border-line px-5 py-4 text-sm last:border-0"><code>{field}</code><span className="text-muted">{copy}</span></div>)}
    </div>

    <h2>Secure defaults</h2>
    <p>Remote JWKS access is explicit because it introduces network behavior into local and CI validation. Configured remote JWKS URLs must use HTTPS; HTTP is accepted only for localhost or loopback development endpoints. The default algorithm policy permits commonly deployed asymmetric algorithms and excludes <code>none</code> and symmetric algorithms until an explicit shared-secret policy exists.</p>
    <p>AuthLint warns when configured clock skew exceeds 300 seconds. Fix clock synchronization rather than compensating with a large validation window.</p>
    <p>For the complete rule catalog and JSON Schemas, see the <a className="text-lime hover:underline" href="https://github.com/authlint/authlint/tree/main/docs">source documentation</a>.</p>
  </DocsLayout>;
}
