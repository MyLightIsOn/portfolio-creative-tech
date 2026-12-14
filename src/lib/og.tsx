import "server-only";
import { getDataset } from "./cached";
import { layoutStars } from "./layout";
import { sampleDataset } from "./sample";
import { galaxySvg } from "./svg";

export const OG_SIZE = { width: 1200, height: 630 };

/** The still galaxy as an image the share pictures can place. */
export async function OgGalaxy({ opacity = 1 }: { opacity?: number }) {
  const data = (await getDataset()) ?? (process.env.NODE_ENV === "development" ? sampleDataset() : null);
  const svg = galaxySvg(data ? layoutStars(data) : []);
  return (
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    <img
      src={`data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`}
      width={880}
      height={660}
      style={{ position: "absolute", top: -15, right: -150, opacity }}
    />
  );
}
