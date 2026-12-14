import { ImageResponse } from "next/og";
import { OG_SIZE, OgGalaxy } from "@/lib/og";
import { site } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `${site.name}, ${site.role}, beside a galaxy made from every commit`;
export const revalidate = 3600;

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#04050a", color: "#e4ebff" }}>
        {await OgGalaxy({})}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 560, paddingLeft: 72 }}>
          <div style={{ fontSize: 84, lineHeight: 1.05, letterSpacing: "-0.02em" }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 32, lineHeight: 1.35, color: "#ffd696" }}>{site.role}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
