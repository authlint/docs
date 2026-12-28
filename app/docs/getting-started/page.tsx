import type { Metadata } from "next";
import { CodeBlock } from "@/components/code-block";
import { DocsLayout } from "@/components/docs-layout";

export const metadata: Metadata = { title: "Getting started with AuthLint", description: "Install AuthLint, create a JWT policy, validate a token, and add identity checks to local development and CI." };

export default function GettingStartedPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "Get started with AuthLint",
    description: metadata.description,
    totalTime: "PT5M",
    tool: [{ "@type": "HowToTool", name: "Go 1.24 or a downloaded AuthLint binary" }],
    step: [
      { "@type": "HowToStep", name: "Install AuthLint", text: "Install the pinned AuthLint CLI with go install or download a release archive and verify its checksum." },
      { "@type": "HowToStep", name: "Run the credential-free demo", text: "Clone the repository and validate the intentionally invalid alg=none fixture to see an actionable finding." },
      { "@type": "HowToStep", name: "Generate a policy", text: "Run authlint init to create a policy containing the expected issuer, audience, JWKS source, algorithms, and clock-skew boundary." },
      { "@type": "HowToStep", name: "Run the check in CI", text: "Validate a sanitized test token with the policy locally and in a pull-request workflow." }
    ]
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <DocsLayout eyebrow="Docs / Getting started" title="Validate your first token." intro="AuthLint runs locally. It does not need an account, hosted service, or application framework integration. Use it as a recurring guardrail in development and CI."><h2>Install</h2><p>Download an archive for your operating system from the <a className="text-lime hover:underline" href="https://github.com/authlint/authlint/releases/tag/v0.9.5">v0.9.5 release</a>, verify it with <code>checksums.txt</code>, and place the <code>authlint</code> binary on your <code>PATH</code>. Go users can install the pinned CLI directly.</p><p>Keep the downloaded archive and <code>checksums.txt</code> in the same directory and verify the checksum before extracting the binary.</p><CodeBlock title="verify release checksums" language="sh" code={`# Linux\nsha256sum --check checksums.txt\n\n# macOS\nshasum -a 256 --check checksums.txt\n\n# Windows PowerShell\nGet-FileHash .\\authlint_v0.9.5_windows_amd64.zip -Algorithm SHA256`} /><CodeBlock title="install" language="sh" code={`go install github.com/authlint/authlint/cmd/authlint@v0.9.5\nauthlint --version`} /><h2>Try it without credentials</h2><p>Clone the repository and run the intentionally invalid fixture to see a complete diagnostic without a real token, identity provider, or network request. It is expected to return exit code <code>2</code> because the fixture uses <code>alg=none</code>.</p><CodeBlock title="credential-free demo" language="sh" code={`git clone https://github.com/authlint/authlint.git\ncd authlint\nmkdir -p bin\ngo build -o bin/authlint ./cmd/authlint\nbin/authlint \\\n  --token-file ./examples/invalid-none.jwt \\\n  --config ./examples/demo-policy.json`} /><p>For a hosted example, use the <a className="text-lime hover:underline" href="https://github.com/authlint/authlint/actions/workflows/authlint-demo.yml">credential-free demo workflow ↗</a> and choose <strong>Run workflow</strong>. It produces a SARIF artifact without requiring a secret.</p><h2>Generate a policy</h2><p>Let AuthLint create the policy shape for you. The interactive command asks for the issuer, audience, public JWKS location, allowed algorithms, and clock-skew budget. Never provide a private signing key.</p><CodeBlock title="interactive policy setup" language="sh" code={`authlint init\n\n# Or use explicit flags in a script\nauthlint init --non-interactive --issuer https://issuer.example.com/ --audience my-api --jwks-url https://issuer.example.com/.well-known/jwks.json`} /><p>For fully offline validation, use <code>--jwks-file ./jwks.json</code> instead of <code>--jwks-url</code>.</p><h2>Run the check</h2><CodeBlock title="terminal" language="sh" code={`authlint --token-file ./token.jwt --config ./authlint.json\n\n# For CI and other automation\nauthlint --token "$JWT" --config ./authlint.json --json`} /><h2>Run it continuously</h2><p>Use the check before commits, on pull requests, and before releases. AuthLint also provides a GitHub Action, reusable workflow, and policy hooks for recurring CI feedback.</p><h2>Exit codes</h2><p>Exit codes are stable for CI: <code>0</code> means success, <code>1</code> warnings, <code>2</code> validation failures, and <code>3</code> invalid configuration or runtime errors.</p><div className="mt-8 rounded-xl border border-warning/30 bg-warning/5 p-5 text-sm leading-6 text-warning">Do not commit tokens, private keys, or credentials to a repository. AuthLint does not print the token or key material.</div></DocsLayout>
  </>;
}
