// src/hooks/useDashboardMetric.ts
import { useEffect, useState } from "react";
import { fetchDashboardMetric } from "../services/dashboardApi";

export const useDashboardMetric = <T extends object, K extends keyof T>(
  endpoint: string,
  key: K
) => {
  const [value, setValue] = useState<number>(0);
  const [raw, setRaw] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await fetchDashboardMetric<T>(endpoint, controller.signal);

        const metricValue = res[key];
        const parsedValue =
          typeof metricValue === "number"
            ? metricValue
            : typeof metricValue === "string"
            ? Number(metricValue)
            : NaN;

        if (Number.isNaN(parsedValue)) {
          throw new Error(`Key "${String(key)}" is not numeric`);
        }

        setValue(parsedValue);
        setRaw(res);
      } catch (err: any) {
        if (err?.name === "CanceledError") return;
        setError(err?.message ?? "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, [endpoint, key]);

  return {
    data: value, 
    raw,
    loading,
    error,
  };
};
