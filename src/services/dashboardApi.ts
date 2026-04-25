import httpService from "./httpservice";
import { ScanGraphResponse, TopScansLimitResponse, DailyScanReportResponse, DailyScanSummaryResponse } from "../types/Dashboard";


export const fetchDashboardMetric = async <T>(
  endpoint: string,
  signal?: AbortSignal
): Promise<T> => {
  const { data } = await httpService.get<T>(endpoint, { signal });
  return data;
};

export const fetchScanGraph = async (
  signal?: AbortSignal
): Promise<ScanGraphResponse> => {
  const { data } = await httpService.get<ScanGraphResponse>("/daily-scan-usage", {
    signal,
  });
  return data;
};

export const fetchTopScansLimit = async (
  signal?: AbortSignal
): Promise<TopScansLimitResponse> => {
  const { data } = await httpService.get<TopScansLimitResponse>("/daily-scan-limit", {
    signal,
  });
  return data;
};

export const fetchDailyScanReport = async (
  signal?: AbortSignal
): Promise<DailyScanReportResponse> => {
  const { data } = await httpService.get<DailyScanReportResponse>(
    "/daily-scan-report",
    { signal }
  );
  return data;
};

export const fetchDailyScansSummary = async (
  signal?: AbortSignal
): Promise<DailyScanSummaryResponse> => {
  const { data } = await httpService.get<DailyScanSummaryResponse>(
    "/daily-scans-summary",
    { signal }
  );
  return data;
};

export const downloadScansCsv = async (
  start_date: string,
  end_date: string,
  signal?: AbortSignal
): Promise<Blob> => {
  const res = await httpService.get("/download-scans-data", {
    params: { start_date, end_date },
    responseType: "blob",
    signal,
  });
  return res.data as Blob;
};

export const getFileLength = async (
  start_date: string,
  end_date: string,
  type: string,
  signal?: AbortSignal
): Promise<any> => {
  const { data } = await httpService.get("/get-file-length", {
    params: { start_date, end_date, type },
    signal,
  });
  return data;
};