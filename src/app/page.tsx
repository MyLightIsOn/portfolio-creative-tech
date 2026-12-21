import Link from "next/link";
import { HomeBoard } from "@/components/HomeBoard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WritingList } from "@/components/WritingList";
import { getDataset } from "@/lib/cached";
import { repoProjects, writing } from "@/lib/projects";
import { sampleDataset } from "@/lib/sample";
import { buildSkyline } from "@/lib/skyline";

export const revalidate = 3600;

export default async function Home() {
  const loaded = await getDataset();
  const data = loaded ?? (process.env.NODE_ENV === "development" ? sampleDataset() : null);
  const skyline = data && buildSkyline(data, repoProjects.map((p) => p.id));

  return (
    <main className="home">
      <SiteHeader current="Work" />
      <HomeBoard skyline={skyline} />
      <section className="band" aria-labelledby="writing-heading">
        <div className="band-head">
          <h2 id="writing-heading">Writing</h2>
          <p>Research articles on AI, trust and accessibility</p>
          <Link href="/writing">All {writing.length} →</Link>
        </div>
        <WritingList />
      </section>
      <SiteFooter />
    </main>
  );
}
