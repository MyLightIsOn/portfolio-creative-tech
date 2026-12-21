import { ImageResponse } from "next/og";
import { OG_SIZE, OgSheet } from "@/lib/og";
import { site } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}`;

export default function Image() {
  return new ImageResponse(<OgSheet label={site.role} title={site.name} foot="Selected work and writing" />, OG_SIZE);
}
