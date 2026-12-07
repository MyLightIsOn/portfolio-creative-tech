import { layoutStars } from "@/lib/layout";
import { getDataset } from "@/lib/cached";
import { galaxySvg } from "@/lib/svg";

export const revalidate = 3600;

export async function GET() {
  const data = await getDataset();
  return new Response(galaxySvg(data ? layoutStars(data) : []), {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
