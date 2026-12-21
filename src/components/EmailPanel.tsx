"use client";

import { useEffect, useState } from "react";

// Stored backward, or the build would stitch the address together in the bundle.
const BACKWARD = "moc.liamg@eroomecnerwaleht";

export function EmailPanel() {
  // Put together in the browser so the address is not in the page for spam bots to read.
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => setAddress([...BACKWARD].reverse().join("")), []);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="email-panel">
      {address && (
        <>
          <a className="address" href={`mailto:${address}`}>
            {address.replace("@", "\u200b@")}
          </a>
          <button type="button" className="copy" onClick={() => navigator.clipboard.writeText(address).then(() => setCopied(true))}>
            <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
          </button>
        </>
      )}
      <noscript>Turn on JavaScript to see the address.</noscript>
    </div>
  );
}
