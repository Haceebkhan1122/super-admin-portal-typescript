// src/hooks/useScanGraph.ts
import { useEffect, useState } from "react";
import { fetchScanGraph } from "../services/dashboardApi";
import { ScanGraphPointApi } from "../types/Dashboard";

/** Normalized point for chart */
export type DailyUsagePoint = { date: string; scans: number };

export const useScanGraph = () => {
  const [data, setData] = useState<DailyUsagePoint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const parsePoint = (p: ScanGraphPointApi): DailyUsagePoint | null => {
      if (!p) return null;
      const date = p.date ?? (p as any).label ?? null;
      const raw = p.scans;
      const parsed = typeof raw === "number" ? raw : Number(raw);
      if (!date || Number.isNaN(parsed)) return null;
      return { date: String(date), scans: parsed };
    };

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchScanGraph(controller.signal);
        const arr = res?.scan_graph ?? [];
        const normalized = arr
          .map(parsePoint)
          .filter((x): x is DailyUsagePoint => x !== null);

        setData(normalized);
      } catch (err: any) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") return;
        setError(err?.message ?? "Failed to load scan graph data");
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
