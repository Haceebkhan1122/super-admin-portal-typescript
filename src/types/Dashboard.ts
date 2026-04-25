export interface TotalAllowedScansResponse {
  total_allowed_scans?: string;
}

export interface TotalScansUsedResponse {
  total_scans_used?: number;
  utilization_percentage?: string;
}

export interface ScansUsedTodayResponse {
  scans_used_today?: number;
  change_from_yesterday?: string;
}

export interface ActiveUsersResponse {
  active_users?: number;
}

export interface RemainingScansResponse {
  remaining_scans?: number;
}

export interface ScanGraphPointApi {
  date: string;            
  scans: number | string;  
}

export interface ScanGraphResponse {
  status?: boolean;
  message?: string;
  scan_graph: ScanGraphPointApi[];
}

export interface TopScansLimitItemApi {
  label: string;           
  value: number | string;  
}

export interface TopScansLimitResponse {
  status?: boolean;
  graphs: {
    top_scans_limit?: TopScansLimitItemApi[];
  };
}

export interface DailyScanReportApiItem {
  name?: string | null;
  number?: string | null;
  email?: string | null;
  user_scan_limit?: number | string | null;
  Scans_used?: number | string | null;
  scans_used?: number | string | null;
  remaining_scans?: number | string | null;
  status?: boolean;
}

export interface DailyScanReportResponse {
  status?: boolean;
  message?: string;
  data?: DailyScanReportApiItem[];
}

/** Normalized row used by UI table */
export interface DailyScanReportRow {
  date: string; 
  userName: string;
  phone: string | null;
  email: string | null;
  salesManager: string | null;
  scansUsed: number;
  assignedLimit: number;
  remainingLimit: number;
  status: boolean;
}

export interface DailyScanSummaryApiItem {
  id?: number;
  scan_id?: string;
  date?: string;      
  name?: string;      
  device?: string;   
  status?: boolean | string | number;
}

export interface DailyScanSummaryResponse {
  status?: boolean;
  message?: string;
  data?: DailyScanSummaryApiItem[];
}

/** Normalized row used by the UI */
export interface DailyScanSummaryRow {
  id: number;
  scanId: string;
  date: string;      
  time: string;   
  userName: string;
  device: string | null;
  status: "completed" | "pending" | "failed";
}

