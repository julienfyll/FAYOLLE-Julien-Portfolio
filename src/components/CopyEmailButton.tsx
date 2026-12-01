"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "@/data/profile";

export function CopyEmailButton({ compact = false }: { compact?: boolean }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm font-medium text-[var(--text)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] cursor-pointer"
      aria-label="Copy email address"
    >
      {copied ? (
        <>
          <Check className="h-4 w-4 text-[var(--emerald)]" />
          <span className="font-mono-code text-xs text-[var(--emerald)]">Copied!</span>
        </>
      ) : (
        <>
          <Copy className="h-4 w-4 text-[var(--text-muted)]" />
          <span>{compact ? "Copy Email" : profile.email}</span>
        </>
      )}
    </button>
  );
}
