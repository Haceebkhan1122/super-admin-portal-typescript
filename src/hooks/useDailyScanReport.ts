import { useEffect, useState } from "react";
import { fetchDailyScanReport } from "../services/dashboardApi";
import { DailyScanReportApiItem, DailyScanReportRow } from "../types/Dashboard";

const formatShortDate = (date: Date) =>
  date.toLocaleString("en-US", { month: "short", day: "numeric" });

const parseNumber = (val: unknown): number => {
  if (typeof val === "number") return val;
  if (typeof val === "string") {
    const n = Number(val.replace(/[^0-9.-]+/g, ""));
    return Number.isNaN(n) ? 0 : n;
  }
  return 0;
};

const STATIC_SALES_MANAGERS = [
  "Sarah Johnson",
  "Michael Chen",
  "David Lee",
  "Emily Parker",
];

export const useDailyScanReport = () => {
  const [data, setData] = useState<DailyScanReportRow[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchDailyScanReport(controller.signal);
        const arr: DailyScanReportApiItem[] = res?.data ?? [];

        const todayLabel = formatShortDate(new Date());

        const normalized: DailyScanReportRow[] = (arr || [])?.map(
          (it, index) => {
            const userName = (it.name ?? "").trim() || "—";
            const phone = it.number ?? null;
            const email = it.email ?? null;

            const salesManager =
              STATIC_SALES_MANAGERS[index % STATIC_SALES_MANAGERS.length];

            const assignedLimit = parseNumber(
              it.user_scan_limit ?? (it as any).userScanLimit
            );
            const scansUsed = parseNumber(
              it.Scans_used ?? it.scans_used ?? (it as any).scansUsed ?? 0
            );
            const remainingLimit = parseNumber(it.remaining_scans ?? 0);

            const status = typeof it.status === "boolean" ? it.status : true;

            return {
              date: todayLabel,
              userName,
              phone,
              email,
              salesManager,
              scansUsed,
              assignedLimit,
              remainingLimit,
              status,
            };
          }
        );

        setData(normalized);
      } catch (err: any) {
        if (err?.name === "CanceledError" || err?.code === "ERR_CANCELED")
          return;
        setError(err?.message ?? "Failed to load daily scan report");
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
