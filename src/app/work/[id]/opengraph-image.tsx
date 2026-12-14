import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { OG_SIZE, OgGalaxy } from "@/lib/og";
import { KIND, pages } from "@/lib/projects";
import { site } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `A case study or paper by ${site.name}`;
export const revalidate = 3600;

// No generateStaticParams: these are drawn on first request. Building them all at once
// asked GitHub for the history so many times together that it answered 403.

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = pages.find((p) => p.id === id);
  if (!project) notFound();
  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#04050a", color: "#e4ebff" }}>
        {await OgGalaxy({ opacity: 0.35 })}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: 72 }}>
          <div style={{ fontSize: 28, letterSpacing: "0.14em", color: project.tint }}>{KIND[project.kind].toUpperCase()}</div>
          <div style={{ maxWidth: 940, fontSize: project.title.length > 50 ? 62 : 80, lineHeight: 1.12, letterSpacing: "-0.02em" }}>{project.title}</div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 28 }}>
            <div>{site.name}</div>
            <div style={{ marginTop: 8, color: "#8791ab" }}>{site.role}</div>
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
