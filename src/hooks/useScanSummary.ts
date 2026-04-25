// hooks/useScanSummary.ts
import { useState, useEffect } from "react";
import { fetchScanById, ScanSummary } from "../services/summaryApi";

export const useScanSummary = (id: number | null) => {
  const [scan, setScan] = useState<ScanSummary | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const getScan = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchScanById(id);
        setScan(data);
      } catch (err: any) {
        console.error(err);
        setError("Failed to fetch scan summary.");
      } finally {
        setLoading(false);
      }
    };

    getScan();
  }, [id]);

  return { scan, loading, error };
};
