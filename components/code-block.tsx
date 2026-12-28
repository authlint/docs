"use client";

import { useState } from "react";

export function CodeBlock({ title, language, code }: { title: string; language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return <div className="code-block overflow-hidden">
    <div className="flex items-center justify-between gap-4 border-b border-[#34616b] px-4 py-3 font-mono text-[11px] uppercase tracking-[.15em] text-[#a6d0d2]">
      <span>{title}</span>
      <div className="flex items-center gap-4">
        <span>{language}</span>
        <button type="button" onClick={copyCode} className="text-[#f7c98e] transition hover:text-white" aria-label={`Copy ${title}`}>
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
    <pre className="code-scroll m-0 p-5 font-mono text-sm leading-7 text-[#eef8f8]"><code>{code}</code></pre>
  </div>;
}
