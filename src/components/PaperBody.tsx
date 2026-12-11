import Image from "next/image";
import type { Block } from "@/lib/types";
import { diagrams, type DiagramName } from "./diagrams";
import { RichText } from "./RichText";

export function PaperBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="paper">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i}>{block.text}</h2>;
          case "h3":
            return <h3 key={i}>{block.text}</h3>;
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
          case "ul": {
            const List = block.type;
            return (
              <List key={i}>
                {block.items.map((item, j) => (
                  <li key={j}>
                    <RichText text={item} />
                  </li>
                ))}
              </List>
            );
          }
          case "ref":
            return (
              <p key={i} className="ref">
                <RichText text={block.text} />
              </p>
            );
          case "figure":
            return (
              <figure key={i} className={block.height > block.width && !block.full ? "tall" : undefined}>
                <Image src={block.src} alt={block.alt} width={block.width} height={block.height} sizes="(max-width: 920px) 100vw, 880px" />
                <figcaption>
                  <RichText text={block.caption} />
                </figcaption>
              </figure>
            );
          case "diagram": {
            const Diagram = diagrams[block.name as DiagramName];
            if (!Diagram) return null;
            return (
              <figure key={i} className="diagram">
                <Diagram />
                <figcaption>
                  <RichText text={block.caption} />
                </figcaption>
              </figure>
            );
          }
        }
      })}
    </div>
  );
}
