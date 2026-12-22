import { HomeBoard } from "@/components/HomeBoard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { WritingList } from "@/components/WritingList";
import { getContributions } from "@/lib/cached";
import { sampleContributions } from "@/lib/sample";
import { buildSkyline } from "@/lib/skyline";

export const revalidate = 3600;

export default async function Home() {
  const loaded = await getContributions();
  const data = loaded ?? (process.env.NODE_ENV === "development" ? sampleContributions() : null);
  const skyline = data && buildSkyline(data.days, data.generatedAt);

  return (
    <main className="home">
      <SiteHeader current="Work" />
      <HomeBoard skyline={skyline} />
      <section className="band" aria-labelledby="writing-heading">
        <div className="band-head">
          <h2 id="writing-heading">Writing</h2>
          <p>Research articles on AI, trust and accessibility</p>
        </div>
        <WritingList />
      </section>
      <SiteFooter />
    </main>
  );
}
