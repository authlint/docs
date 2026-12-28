import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AuthLint FAQ",
  description: "Answers about AuthLint, the local-first identity security CLI for JWT, OAuth, OIDC, authorization, and session policy checks.",
  alternates: { canonical: "https://authlint.dev/faq" },
  keywords: ["AuthLint FAQ", "JWT validation CLI", "identity security CLI", "JWT security CI", "OAuth policy linting"]
};

const faqs = [
  {
    question: "What is AuthLint?",
    answer: "AuthLint is an open-source, framework-agnostic Go CLI for making identity security policy reviewable. It validates JWTs and checks explicit OAuth, OIDC, authorization, and browser-session policies in local development and CI."
  },
  {
    question: "Does AuthLint analyze application source code?",
    answer: "Not currently. AuthLint checks identity artifacts and policy files rather than scanning Spring Boot, Express, ASP.NET, FastAPI, or other framework source code. Keeping the input explicit makes findings reproducible and keeps the first feedback loop framework agnostic."
  },
  {
    question: "What JWT problems can AuthLint find?",
    answer: "The JWT checks cover signature validation, alg=none, unsupported or weak algorithms, missing exp, iss, or aud claims, expired tokens, invalid issuer or audience values, missing signing keys, and excessive clock skew. Each finding has a stable rule ID, an explanation, and a remediation direction."
  },
  {
    question: "Does AuthLint require a hosted service or account?",
    answer: "No. AuthLint runs locally as a Go binary and does not require an AuthLint account, database, or hosted analysis service. Remote JWKS access is explicit when a policy uses a JWKS URL; local JWKS files are supported for offline checks."
  },
  {
    question: "Can AuthLint run in continuous integration?",
    answer: "Yes. AuthLint returns stable exit codes: 0 for success, 1 for warnings, 2 for validation failures, and 3 for invalid configuration or runtime errors. It also supports JSON and SARIF output, a GitHub Action, a reusable workflow, and pre-commit policy hooks."
  },
  {
    question: "Why does AuthLint use a JSON policy file?",
    answer: "The policy file makes the expected issuer, audience, JWKS source, algorithms, required claims, and clock-skew boundary explicit. That gives reviewers a version-controlled contract and gives local runs and CI the same inputs. JSON Schemas provide editor completion and validation."
  },
  {
    question: "Can I try AuthLint without a real token or identity provider?",
    answer: "Yes. The repository includes an intentionally invalid, credential-free JWT fixture using alg=none and a matching demo policy. Running it produces a real JWT005 finding and exit code 2 without contacting an identity provider or exposing credentials."
  },
  {
    question: "Should production JWTs or private keys be committed to a repository?",
    answer: "No. Use sanitized test fixtures for examples and CI-managed secrets for real validation inputs. AuthLint needs the issuer's public JWKS, not a private signing key, and its documentation intentionally avoids production credentials."
  }
];

export default function FAQPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <div className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
      <div className="max-w-3xl">
        <div className="font-mono text-xs uppercase tracking-[.15em] text-signal">AuthLint / FAQ</div>
        <h1 className="mt-5 text-4xl font-medium leading-tight tracking-[-.055em] text-ink sm:text-6xl">Straight answers about identity security linting.</h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">Scope, inputs, CI behavior, and safe usage—without the product-marketing fog.</p>
      </div>
      <div className="mt-16 max-w-4xl border-t border-line">
        {faqs.map((faq, index) => <section key={faq.question} className="grid gap-5 border-b border-line py-8 md:grid-cols-[5rem_1fr] md:gap-8">
          <div className="font-mono text-sm text-signal">0{index + 1}</div>
          <div>
            <h2 className="text-2xl font-medium leading-tight tracking-[-.03em] text-ink">{faq.question}</h2>
            <p className="mt-4 max-w-3xl text-base leading-8 text-muted">{faq.answer}</p>
          </div>
        </section>)}
      </div>
      <div className="mt-16 border-t-4 border-signal bg-panel p-7 sm:p-9">
        <h2 className="text-2xl font-medium tracking-[-.03em] text-ink">Ready to inspect a token?</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-muted">Start with the credential-free fixture, then move the same explicit policy into your own local and CI workflow.</p>
        <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
          <Link className="text-signal hover:underline" href="/docs/getting-started">Read the quickstart ↗</Link>
          <Link className="text-signal hover:underline" href="/rules">Browse the rule catalog ↗</Link>
          <Link className="text-signal hover:underline" href="/compatibility">Review provider compatibility ↗</Link>
        </div>
      </div>
    </div>
  </>;
}
