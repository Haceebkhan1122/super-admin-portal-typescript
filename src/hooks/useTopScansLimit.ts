// src/hooks/useTopScansLimit.ts
import { useEffect, useState } from "react";
import { fetchTopScansLimit } from "../services/dashboardApi";
import { TopScansLimitItemApi } from "../types/Dashboard";

export type UsageByManagerPoint = {
  name: string;
  value: number;
  fill: string;
};

const DEFAULT_PALETTE = [
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#8b5cf6",
  "#06b6d4",
  "#f97316",
  "#64748b",
];

export const useTopScansLimit = () => {
  const [data, setData] = useState<UsageByManagerPoint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const parseItem = (it: TopScansLimitItemApi, index: number): UsageByManagerPoint | null => {
      if (!it) return null;
      const name = it.label ?? (it as any).name ?? null;
      const raw = it.value;
      const parsed = typeof raw === "number" ? raw : Number(raw);
      if (!name || Number.isNaN(parsed)) return null;
      return {
        name: String(name),
        value: parsed,
        fill: DEFAULT_PALETTE[index % DEFAULT_PALETTE.length],
      };
    };

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchTopScansLimit(controller.signal);
        const arr = res?.graphs?.top_scans_limit ?? [];
        const normalized = (arr as TopScansLimitItemApi[])
          .map((it, idx) => parseItem(it, idx))
          .filter((x): x is UsageByManagerPoint => x !== null);

        setData(normalized);
      } catch (err: any) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED") return;
        setError(err?.message ?? "Failed to load top scans data");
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
