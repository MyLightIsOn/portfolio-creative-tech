"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Stored backward, or the build would stitch the address together in the bundle.
const BACKWARD = "moc.liamg@eroomecnerwaleht";

/** "Email" in the header and footer: opens a small modal with the address and a button that copies it. */
export function EmailButton() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const show = useCallback((dialog: HTMLDialogElement | null) => {
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  // Put together in the browser, and only once asked for, so spam bots find no address in the page.
  const address = open ? [...BACKWARD].reverse().join("") : "";

  return (
    <>
      <button type="button" aria-haspopup="dialog" onClick={() => setOpen(true)}>
        Email
      </button>
      {open &&
        // On the body, clear of the header's and footer's link styles.
        createPortal(
          <dialog
            ref={show}
            className="email-modal"
            aria-labelledby="email-title"
            onClose={() => {
              setOpen(false);
              setCopied(false);
            }}
            // Keeps Escape from also closing the phone menu underneath.
            onKeyDown={(e) => e.stopPropagation()}
            onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          >
            <div className="email-bar">
              <h2 id="email-title">Email me</h2>
              <button type="button" aria-label="Close" onClick={(e) => e.currentTarget.closest("dialog")?.close()}>
                ✕
              </button>
            </div>
            <div className="email-body">
              <a className="address" href={`mailto:${address}`}>
                {address.replace("@", "\u200b@")}
              </a>
              <button type="button" className="copy" onClick={() => navigator.clipboard.writeText(address).then(() => setCopied(true))}>
                <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
              </button>
            </div>
          </dialog>,
          document.body,
        )}
    </>
  );
}
