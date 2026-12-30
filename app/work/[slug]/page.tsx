import { redirect } from "next/navigation";

const WORK_SLUG_REDIRECTS: Record<string, string> = {
  "evently-ai": "/portfolio/event-ai",
  "breed-perfumes": "/portfolio/breed-perfumes",
  "griggs-specialist-hospital": "/portfolio/griggs-hospital",
  "the-bold-reviews": "/portfolio/the-bold-reviews",
  "vd-autos": "/portfolio/vd-autos",
  "the-last-page": "/portfolio/the-last-page",
  "pristine-fashion-closet": "/portfolio",
};

export default function WorkSlugBridgePage({
  params,
}: {
  params: { slug: string };
}) {
  redirect(WORK_SLUG_REDIRECTS[params.slug] ?? "/case-studies");
}
