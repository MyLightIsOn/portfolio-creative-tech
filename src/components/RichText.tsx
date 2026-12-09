import { Fragment } from "react";

const INLINE = /(\*[^*]+\*|\[[^\]]+\]\([^)]+\))/g;

/** Renders *italic* and [text](url) without ever treating the text as HTML. */
export function RichText({ text }: { text: string }) {
  return (
    <>
      {text.split(INLINE).map((part, i) => {
        const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
        if (link) {
          return (
            <a key={i} href={link[2]} target="_blank" rel="noreferrer">
              {link[1]}
            </a>
          );
        }
        if (/^\*[^*]+\*$/.test(part)) return <em key={i}>{part.slice(1, -1)}</em>;
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
