"use client";

import { useState } from "react";
import { CheckCircle2, Copy } from "lucide-react";

export function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }}
      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-orbit transition-colors hover:text-pulsar"
    >
      {copied ? <CheckCircle2 size={14} className="text-teal" /> : <Copy size={14} />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

export function CodeBlock({ code, label }: { code: string; label?: string }) {
  return (
    <div className="overflow-hidden border border-[#1F2937] bg-[#080b14]">
      {label && (
        <div className="flex items-center justify-between border-b border-[#1F2937] px-4 py-2">
          <span className="text-xs font-black uppercase tracking-wider text-orbit">{label}</span>
          <CopyButton text={code} />
        </div>
      )}
      <pre className="overflow-x-auto p-4 font-mono text-xs text-starlight">
        <code>{code}</code>
      </pre>
    </div>
  );
}
