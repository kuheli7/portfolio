"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { profile } from "@/data/profile";
import { ArtImage } from "./Theme";
import { CopyIcon } from "./icons";

export function LinkedInQR() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    function syncHash() {
      if (location.hash === "#qr") dialog.current?.showModal();
      else dialog.current?.close();
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(profile.linkedin);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  }

  function wrapFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const buttons = event.currentTarget.querySelectorAll("button");
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  function restoreFocus() {
    setCopyStatus("idle");
    if (location.hash === "#qr") {
      history.replaceState(history.state, "", location.pathname + location.search);
    }
    trigger.current?.focus({ preventScroll: true });
  }

  return (
    <>
      <button ref={trigger} className="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Show my LinkedIn QR
      </button>
      <dialog ref={dialog} className="qr" aria-labelledby="qr-title" aria-describedby="qr-description"
        onKeyDown={wrapFocus} onClose={restoreFocus} onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div className="qr-card">
          {["tl", "tr", "bl", "br"].map(corner => (
            <ArtImage key={corner} className={corner} src="/art/card-corner.webp" alt="" width={160} height={160} />
          ))}
          <svg className="qr-stars" aria-hidden="true" viewBox="0 0 124 20" fill="currentColor">
            <path d="M62 0Q63 9 70 10Q63 11 62 20Q61 11 54 10Q61 9 62 0M44 5L47 10L44 15L41 10ZM80 5L83 10L80 15L77 10Z" />
            <path d="M0 10L35 9V11ZM124 10L89 9V11Z" />
          </svg>
          <h2 id="qr-title">Scan to connect on LinkedIn</h2>
          <Image className="qr-tile" src="/qr-linkedin.svg" alt="QR code for Kuheli Begum’s LinkedIn profile"
            width={450} height={450} unoptimized loading="eager" />
          <p id="qr-description">{profile.linkedin}</p>
          <div className="qr-actions">
            <button type="button" className="button primary" onClick={copyLink}>
              <CopyIcon /> {copyStatus === "copied" ? "Copied!" : "Copy link"}
            </button>
            <button type="button" className="button" onClick={() => dialog.current?.close()}>Close</button>
          </div>
          <p role="status" className={copyStatus === "failed" ? "qr-error" : "sr-only"}>
            {copyStatus === "copied" && "Link copied"}
            {copyStatus === "failed" && "Couldn’t copy. Select the URL above to copy it."}
          </p>
        </div>
      </dialog>
    </>
  );
}
