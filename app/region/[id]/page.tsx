import { notFound } from "next/navigation";
import { RegionDetailClient } from "@/components/RegionDetailClient";
import { getMapMeta, getLiveRegionRows } from "@/lib/api";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function RegionPage({ params }: PageProps) {
  const { id } = await params;
  const [allRegions, { viewBox }] = await Promise.all([
    getLiveRegionRows(),
    Promise.resolve(getMapMeta()),
  ]);

  const region = allRegions.find((r) => r.id === id);
  if (!region) notFound();

  return (
    <RegionDetailClient
      region={region}
      viewBox={viewBox}
      allRegions={allRegions}
    />
  );
}
