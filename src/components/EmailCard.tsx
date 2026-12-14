import Link from "next/link";
import { useEffect, useRef, useState } from "react";

// Stored backward, or the build would stitch the address together in the bundle.
const BACKWARD = "moc.liamg@eroomecnerwaleht";

export function EmailCard({ onClose }: { onClose: () => void }) {
  // Put together in the browser so the address is not in the page for spam bots to read.
  const [address, setAddress] = useState("");
  const [copied, setCopied] = useState(false);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => setAddress([...BACKWARD].reverse().join("")), []);

  useEffect(() => {
    card.current!.focus();
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div ref={card} className="email-card" role="dialog" aria-labelledby="email-heading" tabIndex={-1}>
      <h2 id="email-heading">Email me</h2>
      {address && (
        <>
          <a className="address" href={`mailto:${address}`}>
            {address}
          </a>
          <button type="button" className="copy" onClick={() => navigator.clipboard.writeText(address).then(() => setCopied(true))}>
            <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
          </button>
        </>
      )}
      <noscript>Turn on JavaScript to see the address.</noscript>
      <Link href="/" scroll={false} className="back">
        <span aria-hidden="true">←</span> Back to the galaxy
      </Link>
    </div>
  );
}
