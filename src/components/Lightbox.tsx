"use client";

import Image from "next/image";
import { useRef, useState, type ReactNode } from "react";

type Props = { src: string; alt: string; width: number; height: number; children: ReactNode };

/**
 * A figure's image, which opens over the page when clicked. It starts fitted to the screen;
 * clicking again shows it at its own size, to scroll around. `children` is the caption.
 */
export function Lightbox({ src, alt, width, height, children }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [full, setFull] = useState(false);
  const toggle = () => setFull((was) => !was);
  const close = () => dialog.current?.close();

  return (
    <>
      <button
        type="button"
        className="zoom"
        aria-haspopup="dialog"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}
      >
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 920px) 100vw, 880px" />
        <span className="zoom-hint">Enlarge</span>
      </button>
      {/* Escape and focus return come with showModal. */}
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Enlarged image"
        onClose={() => {
          setOpen(false);
          setFull(false);
        }}
      >
        {/* Mounted only while open, so the full-size file is fetched when it is asked for. */}
        {open && (
          <>
            <div className="lightbox-bar">
              <button type="button" aria-pressed={full} onClick={toggle}>
                Full size
              </button>
              <button type="button" onClick={close}>
                Close <span aria-hidden="true">✕</span>
              </button>
            </div>
            <div className={full ? "lightbox-stage full" : "lightbox-stage"} tabIndex={0} onClick={(e) => e.target === e.currentTarget && close()}>
              <Image src={src} alt={alt} width={width} height={height} unoptimized onClick={toggle} />
            </div>
            <div className="lightbox-caption">{children}</div>
          </>
        )}
      </dialog>
    </>
  );
}
