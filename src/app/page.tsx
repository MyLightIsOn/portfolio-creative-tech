import { GalaxyStage } from "@/components/GalaxyStage";
import { getDataset } from "@/lib/cached";
import { sampleDataset } from "@/lib/sample";

export const revalidate = 3600;

export default async function Home() {
  const loaded = await getDataset();
  const data = loaded ?? (process.env.NODE_ENV === "development" ? sampleDataset() : null);

  return (
    <main className="home">
      <GalaxyStage data={data} />
    </main>
  );
}
