import type { RegionRow } from "@/lib/types";

export function summarizeAlerts(rows: RegionRow[]) {
  let active = 0;
  let preAlert = 0;
  let clear = 0;
  for (const r of rows) {
    if (r.status === "active") active += 1;
    else if (r.status === "pre_alert") preAlert += 1;
    else clear += 1;
  }
  return { active, preAlert, clear, total: rows.length };
}
