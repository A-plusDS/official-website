import { redirect } from "next/navigation";

export default function ServiceSlugBridgePage({
  params,
}: {
  params: { slug: string };
}) {
  redirect(`/services#${params.slug}`);
}
