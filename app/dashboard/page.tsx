import { MapDashboard } from "@/components/MapDashboard";
import { getMapMeta, getLiveRegionRows } from "@/lib/api";

// Always render fresh — never use a cached HTML response for the dashboard.
export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [result, { viewBox }] = await Promise.all([
    getLiveRegionRows(),
    Promise.resolve(getMapMeta()),
  ]);

  return (
    <div className="flex min-h-0 flex-1 flex-col py-3 sm:py-4">
      <MapDashboard
        viewBox={viewBox}
        initialRegions={result.rows}
        initialDataOk={result.ok}
      />
    </div>
  );
}
