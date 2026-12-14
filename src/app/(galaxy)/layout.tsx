import { GalaxyStage } from "@/components/GalaxyStage";
import { getDataset } from "@/lib/cached";
import { sampleDataset } from "@/lib/sample";

export const revalidate = 3600;

/** Home and /email share this layout, so the canvas survives the flight between them. */
export default async function GalaxyLayout({ children }: { children: React.ReactNode }) {
  const loaded = await getDataset();
  const data = loaded ?? (process.env.NODE_ENV === "development" ? sampleDataset() : null);

  return (
    <main className="home">
      <GalaxyStage data={data} />
      {children}
    </main>
  );
}
