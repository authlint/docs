import Link from "next/link";
import { SectionHeading } from "@/components/section-heading";

const rules = [
  ["JWT005", "JWT uses alg=none (no signature).", "High", "Require a signed algorithm."],
  ["JWT010", "JWT is missing the exp claim.", "Medium", "Add an exp claim with a bounded lifetime."],
  ["JWT008", "JWT issuer does not match the expected value.", "High", "Set the expected trusted issuer."],
] as const;

function Arrow() {
  return <svg aria-hidden="true" className="h-5 w-5 text-ink" viewBox="0 0 24 24" fill="none"><path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" strokeLinejoin="miter" /></svg>;
}

function EvidenceReport() {
  return <div className="evidence-report" aria-label="Example AuthLint report">
    <div className="evidence-meta"><span>authlint report</span><span>v0.9.5</span></div>
    <div className="evidence-command"><span className="text-signal">$</span> authlint --token-file token.jwt --config authlint.json</div>
    <div className="evidence-row"><span className="text-pass">PASS</span><span>Signature verified</span><span>JWT002</span></div>
    <div className="evidence-row"><span className="text-pass">PASS</span><span>Issuer policy matched</span><span>iss</span></div>
    <div className="evidence-row"><span className="text-fail">FAIL</span><span>Missing exp claim</span><span>JWT010</span></div>
    <div className="evidence-footer">exit status: <span className="text-fail">2</span></div>
    <p className="evidence-note">Why it matters: tokens without expiration can remain valid indefinitely.<br />Fix: add and enforce an <code>exp</code> claim.</p>
  </div>;
}

export default function Home() {
  return <>
    <section className="border-b border-line bg-mist">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 sm:px-10 sm:py-28 lg:grid-cols-[.92fr_1.08fr] lg:items-center lg:gap-20">
        <div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[.98] tracking-[-.065em] text-ink sm:text-7xl">Identity security linting for <span className="text-signal">local development and CI.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted sm:text-xl">Find JWT and identity policy mistakes before they reach production.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link className="bg-lime px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#066b66]" href="/docs/getting-started">Get started</Link>
            <Link className="border border-ink px-6 py-3.5 text-sm font-semibold text-ink transition hover:bg-panel" href="/rules">View the rules</Link>
          </div>
        </div>
        <EvidenceReport />
      </div>
    </section>

    <section className="border-b border-line bg-[#fff8ea]">
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:py-16">
        <div className="workflow-grid">
          <div className="workflow-step"><div className="workflow-number">1.</div><h2>Input</h2><p>Provide the identity artifact and policy.</p><code>token.jwt<br />authlint.json</code></div>
          <div className="workflow-arrow"><Arrow /></div>
          <div className="workflow-step"><div className="workflow-number">2.</div><h2>Inspect</h2><p>Lint JWT and identity policies locally.</p><code>$ authlint --token-file token.jwt<br />--config authlint.json</code></div>
          <div className="workflow-arrow"><Arrow /></div>
          <div className="workflow-step"><div className="workflow-number">3.</div><h2>Gate</h2><p>Use the results as evidence in CI.</p><code>exit status: 2<br /># fails the build</code></div>
        </div>
      </div>
    </section>

    <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><SectionHeading eyebrow="Rules" title="Concrete checks, visible findings." copy="Each rule names the assumption being tested and points toward a practical fix." /><Link className="shrink-0 text-sm font-semibold text-signal hover:underline" href="/rules">Browse all rules</Link></div>
      <div className="overflow-x-auto border-y border-ink"><table className="rule-table"><thead><tr><th>Rule</th><th>Finding</th><th>Severity</th><th>Fix</th></tr></thead><tbody>{rules.map(([id, finding, severity, fix]) => <tr key={id}><td className="font-mono font-semibold text-signal">{id}</td><td>{finding}</td><td><span className={severity === "High" ? "severity-high" : "severity-medium"}>{severity}</span></td><td className="text-muted">{fix}</td></tr>)}</tbody></table></div>
    </section>

    <section className="border-y border-line bg-panel">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[.7fr_1.3fr] lg:items-start lg:py-24">
        <div><SectionHeading eyebrow="Install" title="Keep the feedback loop close to the code." copy="AuthLint runs locally, without an account or hosted service. Install the pinned CLI first, then bring the same policy into GitHub Actions when you are ready." /><a className="mt-6 inline-block text-sm font-semibold text-signal hover:underline" href="https://github.com/authlint/authlint/actions/workflows/authlint-demo.yml">Try the credential-free demo ↗</a></div>
        <div className="grid gap-8 sm:grid-cols-2"><div><div className="font-mono text-xs uppercase tracking-[.14em] text-muted">Install with Go</div><pre className="install-code"><code>go install github.com/authlint/authlint/cmd/authlint@v0.9.5{`\n`}authlint --version</code></pre></div><div><div className="font-mono text-xs uppercase tracking-[.14em] text-muted">GitHub Actions</div><pre className="install-code"><code>{`- uses: authlint/authlint@v0.9.5\n  with:\n    token-file: token.jwt\n    config: authlint.json`}</code></pre></div></div>
      </div>
    </section>

    <section className="border-t border-[#d7b77c] bg-sand">
      <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><SectionHeading eyebrow="Project" title="An open-source instrument for identity reviews." copy="AuthLint is framework agnostic, MIT licensed, and designed to make authentication and authorization assumptions reviewable in local development and CI." /><div className="border-t border-line"><div className="project-row"><span>Current release</span><strong>v0.9.5</strong></div><div className="project-row"><span>License</span><strong>MIT</strong></div><div className="project-row"><span>Runtime</span><strong>Go binary</strong></div><div className="project-row"><span>Automation</span><strong>GitHub Action + SARIF</strong></div><div className="project-row"><span>Next milestone</span><strong>v1.0 stable core contracts</strong></div></div></div>
      </div>
    </section>

    <section className="border-t border-ink bg-ink text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:py-20"><div><h2 className="max-w-2xl text-4xl font-semibold leading-none tracking-[-.055em] sm:text-6xl">Make identity policy inspectable.</h2><p className="mt-5 max-w-xl text-base leading-7 text-[#c3d4ce]">Start with a token, see the finding, and carry the same evidence into CI.</p></div><div className="flex flex-wrap gap-3"><a href="https://github.com/authlint/authlint" className="bg-signal px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#b95747]">Star on GitHub</a><Link href="/docs" className="border border-[#8aa49d] px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white">Read the docs</Link></div></div></section>
  </>;
}
