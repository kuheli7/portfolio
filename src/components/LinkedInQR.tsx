"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/data/profile";

export function LinkedInQR() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function syncHash() {
      if (location.hash === "#qr") dialog.current?.showModal();
      else dialog.current?.close();
    }
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  function restoreFocus() {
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
        onClose={restoreFocus} onClick={event => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}>
        <div>
          <Image src="/qr-linkedin.svg" alt="QR code for Kuheli Begum’s LinkedIn profile"
            width={820} height={820} unoptimized loading="eager" />
          <h2 id="qr-title">{profile.name}</h2>
          <p id="qr-description">Scan to connect on LinkedIn</p>
          <button className="button mt-3" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </dialog>
    </>
  );
}
