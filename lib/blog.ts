export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  code?: { title: string; language: string; value: string };
};

export type BlogFAQ = { question: string; answer: string };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  readingTime: string;
  category: string;
  keywords: string[];
  answer: string;
  sections: BlogSection[];
  faqs: BlogFAQ[];
};

export const blogPosts: readonly BlogPost[] = [
  {
    slug: "jwt-validation-in-ci",
    title: "JWT validation in CI: what to check before production",
    description: "A practical checklist for validating JWT signatures, algorithms, issuers, audiences, expiry, and clock skew in continuous integration.",
    date: "2026-12-26",
    updated: "2026-12-26",
    readingTime: "7 min read",
    category: "JWT security",
    keywords: ["JWT validation", "JWT security", "JWT CI", "JWT claims", "JWT signature validation"],
    answer: "A useful JWT CI check validates the signature with trusted keys, rejects alg=none and unsupported algorithms, requires exp/iss/aud where appropriate, checks issuer and audience values, and keeps clock skew bounded. It should use sanitized non-production tokens and return a deterministic failure code.",
    sections: [
      {
        heading: "The short JWT validation checklist",
        paragraphs: ["JWT validation is more than checking whether a token has three dot-separated parts. A CI check should verify both cryptographic authenticity and the claims that define where and when the token is valid."],
        bullets: [
          "Verify the signature against a trusted JWKS or local public-key set.",
          "Reject alg=none and allow only explicitly approved algorithms.",
          "Require exp, iss, and aud when the application depends on them.",
          "Match issuer and audience against configuration, never against token-provided expectations.",
          "Reject expired tokens and keep clock skew small and documented.",
          "Use a sanitized fixture token in CI; never commit production credentials."
        ]
      },
      {
        heading: "Why signature validation is not enough",
        paragraphs: ["A valid signature proves that an issuer signed the token. It does not prove that the token was issued for your API, is still within its lifetime, or uses the algorithm your service intended to accept. Those are separate policy decisions and should be visible in the CI configuration."],
        code: { title: "authlint.json", language: "json", value: `{
  "issuer": "https://issuer.example.com/",
  "audiences": ["orders-api"],
  "jwks_file": "./jwks.json",
  "allowed_algorithms": ["RS256"],
  "required": {"exp": true, "iss": true, "aud": true},
  "clock_skew_seconds": 30
}` }
      },
      {
        heading: "Run JWT validation as a recurring guardrail",
        paragraphs: ["Run the check before a policy change is committed, on pull requests, and before releases. The goal is not a one-time token audit; it is to make identity assumptions reviewable every time they change."],
        code: { title: "CI", language: "sh", value: `authlint --token-file ./fixtures/test.jwt \\
  --config ./authlint.json --json` }
      },
      {
        heading: "What a good failure should tell a developer",
        paragraphs: ["A useful diagnostic names the failed rule, explains the security impact, and gives a concrete remediation. “Invalid token” is not enough: a developer needs to know whether the issuer mismatched, the audience was absent, the algorithm was disallowed, or the token was expired."],
        bullets: ["What is wrong: the exact claim or validation rule.", "Why it matters: the security consequence in plain language.", "How to fix it: the policy or issuer change to make next."]
      }
    ],
    faqs: [
      { question: "Should JWTs be validated in CI?", answer: "Yes. CI can validate sanitized non-production tokens and the policy that describes trusted issuers, audiences, algorithms, and lifetimes before identity changes reach production." },
      { question: "What are the most important JWT claims to validate?", answer: "The common high-value claims are exp for lifetime, iss for the trusted issuer, and aud for the intended API or service. The exact set depends on the protocol and application boundary." },
      { question: "Should a production JWT be committed to a repository?", answer: "No. Use a sanitized fixture or a CI secret manager. Public keys and policy configuration can be versioned, but tokens and private keys should remain protected." }
    ]
  },
  {
    slug: "invalid-jwt-audience",
    title: "What does an invalid JWT audience mean?",
    description: "Understand the JWT aud claim, why audience mismatches happen, and how to fix them without weakening token validation.",
    date: "2026-12-26",
    updated: "2026-12-26",
    readingTime: "5 min read",
    category: "JWT troubleshooting",
    keywords: ["invalid JWT audience", "JWT aud claim", "JWT audience mismatch", "JWT validation error"],
    answer: "An invalid JWT audience means the token's aud claim does not identify the API or service that is validating it. The safe fix is to issue the token for the correct audience or configure the validator with the intended audience—not to disable audience validation.",
    sections: [
      {
        heading: "What the aud claim means",
        paragraphs: ["The audience claim identifies the recipients a JWT is intended for. An API should accept a token only when its configured audience matches one of the values in aud. This prevents a token minted for one service from being replayed against another service that trusts the same issuer."],
        code: { title: "JWT payload", language: "json", value: `{
  "iss": "https://issuer.example.com/",
  "sub": "user-123",
  "aud": "orders-api",
  "exp": 1893456000
}` }
      },
      {
        heading: "Common causes of an audience mismatch",
        paragraphs: ["Audience errors are usually configuration mismatches rather than cryptographic failures."],
        bullets: ["The client requested a token for a different API identifier.", "The API uses a different audience spelling or environment-specific value.", "The issuer returns an array of audiences and the validator expects only one value.", "A development token is being tested against a production policy, or vice versa.", "Audience validation was copied from a different service without being reviewed."]
      },
      {
        heading: "The safe way to fix it",
        paragraphs: ["First inspect the token's aud value without treating it as trusted configuration. Then confirm the API's registered identifier and the client request. Change the issuer/client configuration or the validator's explicit policy so both sides describe the same intended recipient."],
        code: { title: "AuthLint policy", language: "json", value: `{
  "issuer": "https://issuer.example.com/",
  "audiences": ["orders-api"],
  "jwks_file": "./jwks.json",
  "required": {"aud": true}
}` }
      },
      {
        heading: "What not to do",
        paragraphs: ["Do not remove aud validation just to make an integration pass. A valid signature and trusted issuer do not establish that a token was minted for your service. If multiple audiences are legitimate, list the explicit set and document why each one is accepted."]
      }
    ],
    faqs: [
      { question: "Is an invalid audience a JWT signature error?", answer: "No. The signature can be valid while the audience is wrong. Signature validation establishes who signed the token; audience validation establishes whether the token was intended for this service." },
      { question: "Can a JWT have more than one audience?", answer: "Yes. The aud claim can be a string or an array of strings. A validator should accept only explicitly configured audience values." },
      { question: "Should I disable audience validation if several services share an issuer?", answer: "No. Configure each service with its own intended audience or an explicit documented set. Disabling the check broadens where a valid token can be replayed." }
    ]
  },
  {
    slug: "oauth-redirect-uri-security",
    title: "OAuth redirect URI security: exact matches, PKCE, and common mistakes",
    description: "A framework-agnostic guide to secure OAuth redirect URIs, authorization code flow, and PKCE for public clients.",
    date: "2026-12-26",
    updated: "2026-12-26",
    readingTime: "8 min read",
    category: "OAuth security",
    keywords: ["OAuth redirect URI security", "OAuth PKCE", "OAuth authorization code flow", "secure OAuth client"],
    answer: "Secure OAuth clients register exact redirect URIs, use authorization code flow, require PKCE with S256 for public clients, avoid implicit and password grants, and use HTTPS except for narrowly scoped loopback development redirects.",
    sections: [
      {
        heading: "Why redirect URIs are security boundaries",
        paragraphs: ["After authorization, the provider sends a code or response to the registered redirect URI. If the URI is broad, wildcarded, or attacker-controlled, an authorization response can be redirected away from the intended application."],
        bullets: ["Register exact callback URLs instead of prefix or wildcard matches.", "Do not include URL fragments in registered redirect URIs.", "Use HTTPS for web applications.", "Allow loopback HTTP only for a deliberate native-development flow."]
      },
      {
        heading: "Prefer authorization code flow with PKCE",
        paragraphs: ["Authorization code flow keeps tokens out of the browser front channel. PKCE binds the authorization request to the later code exchange and is especially important for public clients that cannot keep a client secret."],
        code: { title: "oauth.json", language: "json", value: `{
  "redirect_uris": ["https://app.example.com/oauth/callback"],
  "response_types": ["code"],
  "grant_types": ["authorization_code"],
  "client_type": "public",
  "pkce": {"required": true, "methods": ["S256"]}
}` }
      },
      {
        heading: "OAuth mistakes worth catching automatically",
        paragraphs: ["The highest-value checks are usually configuration checks that can run before deployment."],
        bullets: ["Wildcard redirect URIs.", "HTTP redirect URIs outside loopback development.", "Implicit or resource-owner-password grants.", "Public clients without required PKCE.", "PKCE configured without the S256 method.", "Confidential clients without token-endpoint authentication."]
      },
      {
        heading: "Make the policy part of review",
        paragraphs: ["Keep the OAuth policy in version control and run it on pull requests. This gives reviewers a small, framework-agnostic document that makes redirect and grant changes visible before they reach a provider dashboard or production deployment."],
        code: { title: "CI", language: "sh", value: `authlint oauth check \\
  --config ./oauth.json --json` }
      }
    ],
    faqs: [
      { question: "Should OAuth redirect URIs use exact matching?", answer: "Yes. Exact matching reduces the chance that an attacker can redirect an authorization response to an untrusted location. Avoid wildcards and broad prefix matching." },
      { question: "Is PKCE required for confidential clients?", answer: "PKCE is essential for public clients and is increasingly recommended for confidential clients as defense in depth. AuthLint requires it for public-client policies in its current rules." },
      { question: "Are OAuth implicit and password grants safe for new applications?", answer: "They should generally not be used for new applications. Prefer authorization code flow with PKCE and a properly authenticated token exchange." }
    ]
  }
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
