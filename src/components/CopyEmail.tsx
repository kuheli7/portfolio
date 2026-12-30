"use client";

import { useEffect, useRef, useState } from "react";
import { CopyIcon } from "./icons";

type Status = "idle" | "copied" | "failed";

// Copies the address and shows a small toast.
export function CopyEmail({ email, className = "" }: { email: string; className?: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const timer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setStatus("idle"), 2600);
  }

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={`button ${className}`}
      >
        <CopyIcon /> Copy email
      </button>
      <div
        role="status"
        className={`pointer-events-none fixed bottom-24 lg:bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-2xl border border-line bg-surface py-2.5 pr-5 pl-3 text-left shadow-md transition-opacity duration-300 ${
          status === "idle" ? "opacity-0" : "opacity-100"
        }`}
      >
        {status === "copied" && (
          <>
            <span>
              <strong className="block font-serif text-lg font-medium leading-tight text-ink">Copied!</strong>
              <span className="text-sm text-soft">Purr-fect. Talk soon.</span>
            </span>
          </>
        )}
        {status === "failed" && <span className="py-1 pl-1 text-sm">Couldn’t copy here. The address is {email}.</span>}
      </div>
    </>
  );
}
