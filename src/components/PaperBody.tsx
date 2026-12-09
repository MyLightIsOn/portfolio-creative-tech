import Image from "next/image";
import type { Block } from "@/lib/types";
import { RichText } from "./RichText";

export function PaperBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="paper">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i}>{block.text}</h2>;
          case "p":
            return (
              <p key={i}>
                <RichText text={block.text} />
              </p>
            );
          case "quote":
            return (
              <blockquote key={i}>
                <RichText text={block.text} />
              </blockquote>
            );
          case "ol":
            return (
              <ol key={i}>
                {block.items.map((item) => (
                  <li key={item}>
                    <RichText text={item} />
                  </li>
                ))}
              </ol>
            );
          case "ref":
            return (
              <p key={i} className="ref">
                <RichText text={block.text} />
              </p>
            );
          case "figure":
            return (
              <figure key={i}>
                <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 760px) 100vw, 720px" />
                <figcaption>
                  <RichText text={block.caption} />
                </figcaption>
              </figure>
            );
        }
      })}
    </div>
  );
}
