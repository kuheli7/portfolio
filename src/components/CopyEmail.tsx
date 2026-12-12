"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };
  const [user, domain] = email.split("@");
  return (
    <button type="button" className="contact__email" onClick={copy} aria-label={`Copy ${email}`}>
      <span className="u">
        {user}
        <wbr />@{domain}
      </span>
      <span className="contact__copied" aria-live="polite">
        {copied ? "copied ✓" : ""}
      </span>
    </button>
  );
}
