import { notFound } from "next/navigation";
import { ImageResponse } from "next/og";
import { OG_SIZE, OgSheet } from "@/lib/og";
import { KIND, pages } from "@/lib/projects";
import { site } from "@/lib/site";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = `A case study or paper by ${site.name}`;

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = pages.find((p) => p.id === id);
  if (!project) notFound();
  return new ImageResponse(<OgSheet hue={project.hue} label={project.discipline ?? KIND[project.kind]} title={project.title} foot={`${site.name}. ${site.role}.`} />, OG_SIZE);
}
