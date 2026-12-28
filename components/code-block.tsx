"use client";

import { useState } from "react";

export function CodeBlock({ title, language, code }: { title: string; language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = code;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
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
