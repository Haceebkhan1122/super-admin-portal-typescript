import httpService from "./httpservice";

export interface DailyScanReportParams {
  is_export: number;
  start_date: string;
  end_date: string;
}

export const fetchDailyScanReport = async (params: DailyScanReportParams) => {
  const query = new URLSearchParams({
    is_export: params.is_export.toString(),
    start_date: params.start_date,
    end_date: params.end_date,
  }).toString();

  const response = await httpService.get<Blob>(`/daily-scan-report?${query}`, {
    responseType: "blob",
  });

  return response.data;
};










