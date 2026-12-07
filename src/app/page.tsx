import { GalaxyStage } from "@/components/GalaxyStage";
import { loadDataset } from "@/lib/load";
import { sampleDataset } from "@/lib/sample";

export const revalidate = 3600;

export default async function Home() {
  const loaded = await loadDataset();
  const data = loaded ?? (process.env.NODE_ENV === "development" ? sampleDataset() : null);

  return (
    <main className="home">
      <GalaxyStage data={data} />
    </main>
  );
}
