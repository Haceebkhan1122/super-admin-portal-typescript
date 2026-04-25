
import httpService from "./httpservice";

export interface ScanResult {
  title: string;
  value: string;
  unit?: string;
  description: string[];
  is_normal: boolean;
  tag: string;
  color: string;
  icon: string;
}

export interface HealthScan {
  title: string;
  icon: string;
  result: ScanResult[];
}

export interface ScanData {
  datetime: string;
  healthscan: HealthScan[];
}

export interface ScanSummary {
  id: number;
  data: ScanData;
  message: string;
  status: boolean;
}

export const fetchScanById = async (id: number): Promise<ScanSummary> => {
  const response = await httpService.get<ScanSummary>(`/daily-scans-summary?id=${id}`);
  return response.data;
};
