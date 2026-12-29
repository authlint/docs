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
    slug: "jwt-alg-none",
    title: "What is alg=none in a JWT?",
    description: "Understand why an unsigned JWT is dangerous, how alg=none acceptance happens, and how to reject it safely in local development and CI.",
    date: "2026-12-27",
    updated: "2026-12-27",
    readingTime: "5 min read",
    category: "JWT troubleshooting",
    keywords: ["JWT alg none", "alg=none JWT", "unsigned JWT", "JWT algorithm confusion", "reject alg none"],
    answer: "alg=none tells a JWT verifier that the token has no cryptographic signature. A secure validator must reject it unless an extremely narrow, explicitly controlled test case requires otherwise; production identity policies should require an approved signing algorithm and trusted verification key.",
    sections: [
      {
        heading: "What alg=none means",
        paragraphs: ["The JWT header contains an alg value that names the signing algorithm. When that value is none, the token carries no signature that proves who issued it or whether its contents were changed. It is an unsigned token, not a weaker form of signature verification."],
        code: { title: "JWT header", language: "json", value: `{
  "alg": "none",
  "typ": "JWT"
}` }
      },
      {
        heading: "Why accepting it is dangerous",
        paragraphs: ["If a verifier accepts alg=none in a normal authentication path, an attacker may be able to alter claims such as sub, iss, aud, or role without possessing the issuer's signing key. Checking the token shape or decoding its payload is not proof of authenticity."],
        bullets: ["Never let the token choose an algorithm outside the verifier's explicit allowlist.", "Reject unsigned tokens in production authentication and authorization paths.", "Keep issuer, audience, expiry, and required-claim checks separate from signature verification.", "Use sanitized fixtures to test the rejection path in CI."]
      },
      {
        heading: "Detect it before deployment",
        paragraphs: ["AuthLint reports alg=none as a concrete finding and returns a failure exit code, so the same check can run locally and in a pull-request workflow."],
        code: { title: "credential-free check", language: "sh", value: `authlint --token-file ./examples/invalid-none.jwt \\
  --config ./examples/demo-policy.json` }
      },
      {
        heading: "The safe fix",
        paragraphs: ["Configure the verifier with the algorithms your issuer actually uses and the trusted JWKS or public-key source it publishes. For example, a policy can allow RS256 and ES256 while requiring exp, iss, and aud. Do not fix an alg=none finding by merely ignoring the diagnostic; fix the algorithm and key trust boundary."],
        code: { title: "authlint.json", language: "json", value: `{
  "issuer": "https://issuer.example.com/",
  "audiences": ["orders-api"],
  "jwks_file": "./jwks.json",
  "allowed_algorithms": ["RS256", "ES256"],
  "required": {"exp": true, "iss": true, "aud": true},
  "clock_skew_seconds": 30
}` }
      }
    ],
    faqs: [
      { question: "Is alg=none always an attack?", answer: "It is an unsigned-token mode. In a normal production authentication path, accepting it removes the cryptographic proof that the issuer signed the claims and should be treated as unsafe. A deliberately isolated test fixture can use it to verify that a validator rejects it." },
      { question: "Does checking iss and aud make alg=none safe?", answer: "No. Issuer and audience checks describe where a token should be used, but an unsigned token allows those claims to be changed. Signature and algorithm validation are still required." },
      { question: "How should I prevent alg=none acceptance?", answer: "Use a verifier with an explicit algorithm allowlist, require a trusted public key or JWKS source, and add a sanitized alg=none regression fixture to local and CI checks." }
    ]
  },
  {
    slug: "validate-jwt-signature",
    title: "How to validate a JWT signature safely",
    description: "A practical guide to trusted JWKS keys, algorithm allowlists, key rotation, and the claim checks a signature cannot replace.",
    date: "2026-12-27",
    updated: "2026-12-27",
    readingTime: "6 min read",
    category: "JWT security",
    keywords: ["validate JWT signature", "JWT signature verification", "JWT JWKS", "JWT algorithm allowlist", "JWT key rotation"],
    answer: "Safely validating a JWT signature means checking the signature with a trusted public key, constraining the accepted algorithm, selecting the expected key during rotation, and separately validating issuer, audience, and expiry. A valid signature alone does not make a token safe to accept.",
    sections: [
      {
        heading: "What a JWT signature proves",
        paragraphs: ["A valid signature shows that a trusted signing key produced the token and that the signed bytes have not changed. It does not prove that the token was issued for your API, is still within its lifetime, or uses the algorithm your service intended to accept. Those checks belong to the validation policy."],
        bullets: ["Verify against a trusted JWKS or local public-key set.", "Allow only explicitly approved algorithms.", "Match the issuer and audience to configuration owned by the service.", "Require exp and reject tokens outside the allowed clock-skew window."]
      },
      {
        heading: "Use trusted keys and an algorithm allowlist",
        paragraphs: ["The key source and algorithm are part of the trust boundary. Do not let the token choose a verification method that the policy did not allow, and do not treat a key URL from an untrusted token claim as a trusted key source. A JWKS can contain several keys while an issuer rotates signing material; select the key by kid only within the configured, trusted set."],
        code: { title: "authlint.json", language: "json", value: `{
  "issuer": "https://issuer.example.com/",
  "audiences": ["orders-api"],
  "jwks_file": "./jwks.json",
  "allowed_algorithms": ["RS256", "ES256"],
  "required": {"exp": true, "iss": true, "aud": true},
  "clock_skew_seconds": 30
}` }
      },
      {
        heading: "Key rotation should be a normal case",
        paragraphs: ["Providers commonly publish an active signing key and one or more keys retained for recently issued tokens. A validator should select a matching kid from the trusted JWKS, reject an unknown key, and avoid caching keys forever. Test rotation-shaped fixtures so a provider key change does not become a production surprise."],
        bullets: ["Keep the JWKS source explicit and reviewable.", "Test multiple keys with distinct kid values.", "Treat an unknown kid as a validation failure, not as permission to fetch an arbitrary key.", "Refresh remote metadata deliberately and document the network boundary."]
      },
      {
        heading: "Run the checks before deployment",
        paragraphs: ["Use sanitized, non-production tokens in CI. The policy can be committed for review, while tokens and private keys remain protected. AuthLint reports the failed rule, the security impact, and a concrete fix, then returns a stable failure code for the pipeline."],
        code: { title: "CI", language: "sh", value: `authlint --token-file ./fixtures/test.jwt \\
  --config ./authlint.json --json` }
      }
    ],
    faqs: [
      { question: "Does a valid JWT signature mean the token is safe to accept?", answer: "No. A valid signature establishes that a trusted key signed the token. The validator must still check the allowed algorithm, issuer, audience, expiry, and any application-specific required claims." },
      { question: "Should the JWT choose the JWKS URL used for verification?", answer: "No. Configure the trusted JWKS source outside the token. Token-controlled key URLs can create key injection and trust-boundary problems." },
      { question: "How should a validator handle JWT key rotation?", answer: "Use the configured trusted JWKS, select a matching kid from its keys, test multi-key rotation fixtures, and fail safely when the key is unknown or unavailable." }
    ]
  },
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
  },
  {
    slug: "what-is-jwks",
    title: "What is a JWKS and how should you trust it?",
    description: "Understand JSON Web Key Sets, kid-based key rotation, local versus remote JWKS files, and the trust boundaries every JWT verifier should enforce.",
    date: "2026-12-28",
    updated: "2026-12-28",
    readingTime: "6 min read",
    category: "JWT security",
    keywords: ["what is JWKS", "JWKS JWT", "JSON Web Key Set", "JWT key rotation", "trusted JWKS"],
    answer: "A JWKS is a JSON Web Key Set: a document containing the public keys an issuer publishes for verifying signed JWTs. A verifier should use a configured, trusted JWKS source, select the expected key by kid, allow only approved algorithms, and fail safely when the key is missing or the source is unavailable.",
    sections: [
      {
        heading: "What a JWKS contains",
        paragraphs: ["A JWKS is a JSON document with a keys array. Each JSON Web Key describes public key material and commonly includes a key ID such as kid, a key type such as RSA or EC, an algorithm, and a signing use. The document is public verification material; it must never contain private signing keys."],
        code: { title: "jwks.json", language: "json", value: `{
  "keys": [{
    "kty": "RSA",
    "kid": "rotation-2026-01",
    "use": "sig",
    "alg": "RS256",
    "n": "...",
    "e": "AQAB"
  }]
}` }
      },
      {
        heading: "Why kid matters during rotation",
        paragraphs: ["Issuers rotate signing keys without invalidating every token at once. A token's kid lets the verifier select the matching public key from the issuer's trusted set. An unknown kid should be a validation failure, not a reason to trust a key supplied by the token or to accept the signature without verification."],
        bullets: ["Keep more than one active or recently retired key when the issuer requires overlap.", "Select only from the configured JWKS.", "Treat an unknown kid as a failed trust check.", "Test rotation-shaped fixtures before relying on a provider integration."]
      },
      {
        heading: "Local versus remote JWKS",
        paragraphs: ["A local JWKS file makes validation deterministic and offline, which is often the best choice for hermetic CI and regression tests. A remote jwks_url can follow key rotation automatically, but it introduces network availability, TLS, caching, and change-management concerns. Make that choice explicit in the policy."],
        code: { title: "authlint.json", language: "json", value: `{
  "issuer": "https://issuer.example.com/",
  "audiences": ["orders-api"],
  "jwks_file": "./jwks.json",
  "allowed_algorithms": ["RS256"],
  "required": {"exp": true, "iss": true, "aud": true}
}` }
      },
      {
        heading: "The trust rules that matter",
        paragraphs: ["A JWKS is only useful inside a complete validation policy. Configure the expected issuer and audience outside the token, restrict algorithms explicitly, and never follow token-controlled jku or x5u URLs as an alternative key source. A key that verifies a signature is not automatically a key your service should trust."],
        code: { title: "CI", language: "sh", value: `authlint --token-file ./fixtures/test.jwt \\
  --config ./authlint.json --json` }
      }
    ],
    faqs: [
      { question: "Is a JWKS private or secret?", answer: "A JWKS normally contains public verification keys and is safe to publish. It must not contain private signing keys, client secrets, or tokens." },
      { question: "Should I trust the JWKS URL in a JWT header?", answer: "No. Configure the trusted JWKS source outside the token. Token-controlled key URLs can turn an untrusted token into a key-injection path." },
      { question: "What should happen when a JWT kid is missing from the JWKS?", answer: "The verifier should fail safely and report that the signing key was not found. Refresh or review the trusted key set rather than accepting an arbitrary key." }
    ]
  },
  {
    slug: "how-to-validate-jwt-in-go",
    title: "How to validate a JWT in Go",
    description: "A practical Go JWT validation checklist covering trusted keys, algorithm allowlists, issuer, audience, expiry, and CI regression checks.",
    date: "2026-12-28",
    updated: "2026-12-28",
    readingTime: "7 min read",
    category: "Go identity security",
    keywords: ["validate JWT in Go", "Go JWT validation", "golang JWT security", "JWT JWKS Go", "JWT validation CI"],
    answer: "To validate a JWT safely in Go, verify its signature with a trusted public key or JWKS, restrict the accepted algorithm, check issuer and audience against application configuration, require a bounded expiry, and test those rules with sanitized fixtures. Decoding the payload is not validation.",
    sections: [
      {
        heading: "Start with the security boundary",
        paragraphs: ["A JWT parser can decode a header and payload without proving that an issuer signed them. Validation begins by defining the trust boundary outside the token: the issuer you expect, the audience your service accepts, the algorithms you allow, and the public key source you trust."],
        bullets: ["Treat the token as untrusted input until signature verification succeeds.", "Never let alg, jku, or x5u in the token choose an arbitrary verification method or key URL.", "Allow only the algorithms your issuer and application explicitly support.", "Keep issuer and audience expectations in reviewed application configuration."]
      },
      {
        heading: "Validate the signature and claims separately",
        paragraphs: ["A valid signature is necessary but not sufficient. After verifying the signature with the expected key, check exp for lifetime, iss for the trusted issuer, and aud for the intended API. Reject expired tokens and keep the clock-skew allowance small enough to be meaningful."],
        code: { title: "validation policy", language: "json", value: `{
  "issuer": "https://issuer.example.com/",
  "audiences": ["orders-api"],
  "jwks_file": "./jwks.json",
  "allowed_algorithms": ["RS256"],
  "required": {"exp": true, "iss": true, "aud": true},
  "clock_skew_seconds": 30
}` }
      },
      {
        heading: "Test the failure paths in Go projects",
        paragraphs: ["The most valuable tests are the ones that prevent a future refactor from weakening validation: an unsigned token must fail, an unknown key must fail, a wrong audience must fail, and an expired token must fail. Use fake issuers, public test keys, and non-production tokens in the repository."],
        bullets: ["Keep a sanitized alg=none regression fixture.", "Test more than one key and kid to model rotation.", "Assert the exact failure category rather than only a generic invalid-token error.", "Run the same policy check locally and in pull-request CI."]
      },
      {
        heading: "Use AuthLint as a repeatable guardrail",
        paragraphs: ["AuthLint does not replace the verifier in your Go service. It gives the policy and representative token a deterministic, framework-agnostic check before deployment, so the assumptions around your Go implementation are visible in review and enforced in CI."],
        code: { title: "credential-free smoke test", language: "sh", value: "go install github.com/authlint/authlint/cmd/authlint@v0.9.5\nauthlint --token-file ./fixtures/test.jwt --config ./authlint.json --json" }
      }
    ],
    faqs: [
      { question: "Is decoding a JWT in Go the same as validating it?", answer: "No. Decoding only reads untrusted token contents. Validation must verify a trusted signature, constrain the algorithm, and check issuer, audience, expiry, and other required claims." },
      { question: "Which JWT claims should a Go API usually check?", answer: "The common high-value checks are exp for lifetime, iss for the trusted issuer, and aud for the intended API. The exact policy depends on the service boundary, but the expectations should be explicit and reviewed." },
      { question: "Can AuthLint validate the JWT inside my Go application?", answer: "AuthLint is a CLI guardrail for representative tokens and explicit policy files; it does not replace the runtime verifier in your Go service. Use it to catch policy and configuration mistakes in local development and CI." }
    ]
  },
  {
    slug: "jwt-security-checklist",
    title: "JWT security checklist: 10 things to verify before production",
    description: "A practical checklist for JWT signatures, algorithms, JWKS trust, claims, expiry, key rotation, and CI regression coverage.",
    date: "2026-12-28",
    updated: "2026-12-28",
    readingTime: "8 min read",
    category: "JWT security checklist",
    keywords: ["JWT security checklist", "JWT best practices", "JWT validation checklist", "secure JWT"],
    answer: "Before production, verify a JWT with a trusted key, allow only approved algorithms, reject alg=none, require the claims your service depends on, check issuer and audience, enforce expiry, bound clock skew, handle key rotation, reject token-controlled key URLs, and exercise the failure paths in CI.",
    sections: [
      {
        heading: "The 10-point checklist",
        paragraphs: ["JWT security is a chain of decisions rather than a single parser call. Use this checklist during design review and keep the corresponding policy and sanitized fixtures in version control."],
        bullets: [
          "Verify the signature with a configured, trusted public key or JWKS.",
          "Allow only the signing algorithms your issuer and service explicitly support.",
          "Reject alg=none and do not let the token select a weaker verifier.",
          "Do not follow jku or x5u URLs from an untrusted token as a key source.",
          "Require exp and reject tokens outside their bounded lifetime.",
          "Match iss against the expected issuer configured by the service.",
          "Match aud against the intended API or an explicit approved set.",
          "Keep clock skew small, documented, and bounded.",
          "Test multiple kid values and fail safely when a signing key is unknown.",
          "Run sanitized success and failure fixtures in local development and CI."
        ]
      },
      {
        heading: "Start with the trust boundary",
        paragraphs: ["Treat every JWT header and claim as untrusted input until signature verification succeeds. The application—not the token—should define the expected issuer, audience, algorithm allowlist, and key source. A valid signature proves that a trusted key signed the bytes; it does not prove that the token is intended for this service."],
        bullets: ["Keep issuer and audience expectations in reviewed configuration.", "Use a local JWKS for deterministic tests or an explicit HTTPS source for controlled rotation.", "Never let a token choose an arbitrary verification key or algorithm."]
      },
      {
        heading: "Claims and lifetime are separate checks",
        paragraphs: ["Signature verification, issuer validation, audience validation, and lifetime validation answer different questions. Keep them visible as separate policy checks so a future configuration change cannot silently weaken the service boundary."],
        bullets: ["exp proves the token is within its permitted lifetime.", "iss proves the configured trusted issuer produced it.", "aud proves the token was intended for this API.", "A small clock-skew allowance handles honest clock differences without creating an open-ended grace period."]
      },
      {
        heading: "Test key rotation and failure paths",
        paragraphs: ["Issuers commonly publish more than one public key while rotating signing material. Select a key by kid only within the configured JWKS, test old and new keys during the overlap period, and treat an unknown kid as a validation failure. Never solve rotation by trusting a key URL supplied by the token."],
        bullets: ["Keep sanitized alg=none, wrong-audience, expired, and unknown-key fixtures.", "Assert exact failure categories instead of only a generic invalid-token error.", "Run the same policy command locally and on pull requests.", "Never commit production tokens, private keys, client secrets, or tenant identifiers."]
      }
    ],
    faqs: [
      { question: "What is the most important JWT security check?", answer: "Use a trusted verification key and an explicit algorithm allowlist, then validate issuer, audience, expiry, and required claims. No single check replaces the others." },
      { question: "Is a signed JWT automatically safe?", answer: "No. A valid signature shows that a trusted key signed the token, but the token can still be for the wrong issuer, audience, algorithm, or time window." },
      { question: "Should I test JWT security in CI?", answer: "Yes. Run sanitized representative tokens and policy files in pull requests and before releases so changes to issuers, audiences, algorithms, or lifetimes remain reviewable." }
    ]
  },
  {
    slug: "jwt-validation-github-actions",
    title: "How to validate JWTs in GitHub Actions safely",
    description: "A safe GitHub Actions pattern for validating JWTs with AuthLint, sanitized fixtures, CI secrets, stable exit codes, and SARIF results.",
    date: "2026-12-29",
    updated: "2026-12-29",
    readingTime: "6 min read",
    category: "JWT security in CI",
    keywords: ["JWT GitHub Actions", "validate JWT in CI", "JWT secrets GitHub Actions", "JWT SARIF", "AuthLint GitHub Action"],
    answer: "The safest GitHub Actions JWT check keeps policy and public verification keys reviewable, supplies only a short-lived or sanitized token through the runner's secret manager, pins the AuthLint Action to a release, and treats the exit code and SARIF result as the review evidence.",
    sections: [
      {
        heading: "Keep the trust boundary explicit",
        paragraphs: ["A CI job should not discover its validation policy from the token it is checking. Commit the expected issuer, audience, allowed algorithms, required claims, and a trusted JWKS source as reviewable configuration. Keep tokens, private keys, and client secrets out of the repository."],
        bullets: ["Use a sanitized non-production token for deterministic pull-request checks.", "Use a CI-managed secret only when the check genuinely needs a live token.", "Prefer a local JWKS file for hermetic tests; use a remote HTTPS JWKS URL deliberately.", "Never let jku or x5u in a token choose the verification key source."]
      },
      {
        heading: "Pin the Action and pass the token safely",
        paragraphs: ["Pin AuthLint to a release tag or commit that your repository has reviewed. The Action runs the validator on the GitHub runner; it does not send the token or policy to an AuthLint service."],
        code: { title: "workflow.yml", language: "yaml", value: `- name: Validate identity token\n  uses: authlint/authlint@v0.9.5\n  with:\n    token: \${{ secrets.TEST_JWT }}\n    config: ./authlint.json\n    sarif-file: authlint-results.sarif` }
      },
      {
        heading: "Use sanitized fixtures for pull requests",
        paragraphs: ["A pull request should be testable from a fork without granting access to production credentials. Store a short-lived, non-production fixture only where your repository's threat model permits it, or use the credential-free demo to verify the workflow wiring. Never print the token, decode it into logs, or include it in an artifact."],
        code: { title: "credential-free demo", language: "yaml", value: `- name: Run AuthLint fixture\n  uses: authlint/authlint@v0.9.5\n  with:\n    token-file: ./examples/invalid-none.jwt\n    config: ./examples/demo-policy.json\n    sarif-file: authlint-results.sarif` }
      },
      {
        heading: "Let the exit code gate the change",
        paragraphs: ["AuthLint returns 0 when validation succeeds, 1 for warnings, 2 for validation failures, and 3 for configuration or runtime errors. Those codes make the same policy useful as a local check and as a pull-request gate. If you need to upload SARIF after a finding, allow the validator step to finish and upload the report with an always condition before applying the final gate."],
        bullets: ["Use JSON when another tool needs machine-readable findings.", "Use SARIF when the repository uses GitHub code-scanning results.", "Treat a configuration or runtime error as a separate operational failure.", "Keep the policy and representative fixture versioned so reviewers can reproduce the result locally."]
      },
      {
        heading: "What a safe CI result should show",
        paragraphs: ["A useful result tells the developer which rule failed, why the identity boundary matters, and what to change. It should not expose token contents or private material. AuthLint's job is to make the identity assumption reviewable while leaving runtime authentication in the application that owns it."],
        code: { title: "local reproduction", language: "sh", value: `authlint --token-file ./fixtures/test.jwt \\\n  --config ./authlint.json --json` }
      }
    ],
    faqs: [
      { question: "Should a production JWT be committed to GitHub?", answer: "No. Use a sanitized non-production fixture for repeatable checks or pass a short-lived test token through GitHub's secret manager. Never commit production tokens, private keys, or client secrets." },
      { question: "Does AuthLint send my token to a hosted service?", answer: "No. The CLI and GitHub Action run locally on the developer machine or GitHub runner. A policy can make an explicit remote JWKS request, but AuthLint does not require an AuthLint account or hosted analysis service." },
      { question: "How should I publish JWT findings in GitHub Actions?", answer: "Use AuthLint's SARIF output and upload it with the repository's code-scanning workflow when that is appropriate. Keep the token and policy contents out of logs and artifacts, and preserve the validator exit code as the gate." }
    ]
  },
  {
    slug: "jwt-clock-skew",
    title: "What is JWT clock skew and how much should you allow?",
    description: "Understand why clock skew causes JWT expiry failures, how much tolerance is reasonable, and why a large grace period weakens token lifetime checks.",
    date: "2026-12-28",
    updated: "2026-12-28",
    readingTime: "5 min read",
    category: "JWT troubleshooting",
    keywords: ["JWT clock skew", "JWT expiration leeway", "JWT expired token", "JWT clock tolerance", "JWT validation time"],
    answer: "JWT clock skew is the small difference between the clocks that issue and validate a token. Allow only a documented, bounded tolerance—often a small number of seconds—then enforce exp normally. A large grace period can make an expired token usable for much longer than intended.",
    sections: [
      {
        heading: "Why clock skew causes JWT failures",
        paragraphs: ["JWT expiration is evaluated using time on more than one system: the issuer creates the exp claim, and the API checks it using its own clock. Small differences caused by network delay, clock synchronization, or scheduling can make a token appear expired slightly earlier than the issuer expected."],
        bullets: ["Keep hosts synchronized with a trusted time source.", "Treat clock tolerance as a narrow compatibility allowance, not a second lifetime.", "Record the configured value so reviewers can see the security tradeoff."]
      },
      {
        heading: "How much tolerance is reasonable?",
        paragraphs: ["There is no universal number for every deployment, but the tolerance should be small relative to the token lifetime and the system's measured clock drift. A value such as 30 seconds may be reasonable for a controlled environment; the right value should come from operational evidence, not from suppressing an expiry failure."],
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
        heading: "Why a large grace period is risky",
        paragraphs: ["Clock skew is applied around time-based validation. If the allowance is too large, a token can remain accepted after its intended expiry, extending the window in which a stolen or replayed token can be used. It can also hide clock-synchronization problems that should be fixed at the infrastructure layer."],
        bullets: ["Do not use clock skew to make long-lived tokens seem reliable.", "Do not make the allowance larger than the operational problem requires.", "Prefer shorter token lifetimes when replay exposure matters.", "Alert on repeated expiry failures instead of continually increasing tolerance."]
      },
      {
        heading: "Test the boundary in CI",
        paragraphs: ["Keep sanitized fixtures close to the policy and test tokens just before expiry, just after expiry, and outside the allowed tolerance. This makes the boundary explicit and prevents a future configuration change from silently turning expiry into a best-effort check."],
        code: { title: "CI", language: "sh", value: `authlint --token-file ./fixtures/near-expiry.jwt \\
  --config ./authlint.json --json` }
      }
    ],
    faqs: [
      { question: "Does clock skew make an expired JWT valid forever?", answer: "No. It should be a bounded tolerance around the expiry check. The risk comes from configuring the tolerance so large that it materially extends the token's intended lifetime." },
      { question: "Should I disable exp validation when clocks are unreliable?", answer: "No. Fix clock synchronization and use a small documented tolerance. Disabling expiry removes an important limit on token replay." },
      { question: "What is a good default for JWT clock skew?", answer: "Use the smallest value supported by measured clock drift and normal request delay in your environment. A small value such as 30 seconds can be a starting point, but it should be reviewed rather than treated as universal." }
    ]
  }
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
