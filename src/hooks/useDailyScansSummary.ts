import { useEffect, useState } from "react";
import { fetchDailyScansSummary } from "../services/dashboardApi";
import {
  DailyScanSummaryApiItem,
  DailyScanSummaryRow,
} from "../types/Dashboard";

const splitDateTime = (raw?: string): { date: string; time: string } => {
  if (!raw) return { date: "—", time: "—" };
  const parts = raw.trim().split(" ");
  if (parts.length >= 3) {
    const time = `${parts[parts.length - 2]} ${parts[parts.length - 1]}`;
    const datePart = parts.slice(0, parts.length - 2).join(" ");
    try {
      const d = new Date(datePart);
      if (!Number.isNaN(d.getTime())) {
        const date = d.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric" });
        return { date, time };
      }
    } catch {}
    return { date: datePart, time };
  }

  return { date: raw, time: "" };
};

const normalizeStatus = (raw: unknown): DailyScanSummaryRow["status"] => {
  if (typeof raw === "boolean") return raw ? "completed" : "pending";
  if (typeof raw === "number") return raw === 1 ? "completed" : "pending";
  if (typeof raw === "string") {
    const s = raw.toLowerCase();
    if (s.includes("comp") || s.includes("done") || s.includes("success")) return "completed";
    if (s.includes("fail") || s.includes("error")) return "failed";
    if (s.includes("pend")) return "pending";
  }
  return "pending";
};

export const useDailyScansSummary = () => {
  const [data, setData] = useState<DailyScanSummaryRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchDailyScansSummary(controller.signal);
        const arr: DailyScanSummaryApiItem[] = res?.data ?? [];

        const normalized: DailyScanSummaryRow[] = (arr || [])
          ?.map((it) => {
            if (!it) return null;
            const id = Number(it.id ?? 0);
            const scanId = String(it.scan_id ?? it.scan_id ?? `Scan-${id}`);
            const name = (it.name ?? (it as any).user ?? "").toString().trim() || "—";
            const device = (it.device ?? (it as any).dev ?? null) as string | null;

            const { date, time } = splitDateTime(it.date ?? String(it.date ?? ""));

            const status = normalizeStatus(it.status);

            return {
              id,
              scanId,
              date,
              time,
              userName: name,
              device,
              status,
            } as DailyScanSummaryRow;
          })
          .filter((x): x is DailyScanSummaryRow => x !== null);

        setData(normalized);
      } catch (err: any) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") return;
        setError(err?.message ?? "Failed to load daily scans summary");
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, []);

  return { data, loading, error };
};
