import type { RegionRow } from "@/lib/types";

export function summarizeAlerts(rows: RegionRow[]) {
  let active = 0;
  let preAlert = 0;
  let clear = 0;
  for (const r of rows) {
    if (r.status === "red" || r.status === "yellow") active += 1;
    else if (r.status === "partial_red" || r.status === "partial_yellow") preAlert += 1;
    else clear += 1;
  }
  return { active, preAlert, clear, total: rows.length };
}
