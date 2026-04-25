import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import {
  Activity,
  TrendingUp,
  Users,
  BarChart3,
  Download,
  Eye,
  ChevronDown,
  ChevronUp,
  Database,
} from "lucide-react";
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { mockScans } from "../data/mockData";
import ScanSummaryModal from "./ScanSummaryModal";
import DownloadScanDataModal from "./DownloadScanDataModal";
import { useDashboardMetric } from "../../hooks/useDashboardMetric";
import { useScanGraph } from "../../hooks/useScanGraph";
import { useTopScansLimit } from "../../hooks/useTopScansLimit";
import { useDailyScanReport } from "../../hooks/useDailyScanReport";
import { useDailyScansSummary } from "../../hooks/useDailyScansSummary";
import {
  TotalAllowedScansResponse,
  TotalScansUsedResponse,
  ScansUsedTodayResponse,
  ActiveUsersResponse,
  RemainingScansResponse,
} from "../../types/Dashboard";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { data, loading, error } = useDailyScanReport();
  
  const {
    data: scans,
    loading: loadingScansSummary,
    error: errorScansSummary,
  } = useDailyScansSummary();

  const {
    data: totalAllocatedData,
    loading: loadingAllocated,
    error: errorAllocated,
  } = useDashboardMetric<TotalAllowedScansResponse, "total_allowed_scans">(
    "/dashboard/total-allowed-scans",
    "total_allowed_scans"
  );

  const {
    data: totalUsedData,
    raw: totalScansUsedRaw,
    loading: loadingUsed,
    error: errorUsed,
  } = useDashboardMetric<TotalScansUsedResponse, "total_scans_used">(
    "/dashboard/total-scans-used",
    "total_scans_used"
  );

  const {
    data: usedTodayData,
    raw: scansTodayRaw,
    loading: loadingUsedToday,
    error: errorUsedToday,
  } = useDashboardMetric<ScansUsedTodayResponse, "scans_used_today">(
    "/dashboard/scans-used-today",
    "scans_used_today"
  );

  const {
    data: remainingData,
    loading: loadingRemaining,
    error: errorRemaining,
  } = useDashboardMetric<RemainingScansResponse, "remaining_scans">(
    "/dashboard/remaining-scans",
    "remaining_scans"
  );

  const {
    data: activeUsersData,
    loading: loadingActiveUsers,
    error: errorActiveUsers,
  } = useDashboardMetric<ActiveUsersResponse, "active_users">(
    "/dashboard/active-users",
    "active_users"
  );

  const {
    data: dailyUsageData,
    loading: loadingDailyUsage,
    error: errorDailyUsage,
  } = useScanGraph();
  const {
    data: usageBySalesManager,
    loading: loadingTopScans,
    error: errorTopScans,
  } = useTopScansLimit();

  // chart-level loading/error
  const chartLoading = loadingDailyUsage || loadingTopScans;
  const chartError = errorDailyUsage ?? errorTopScans;

  const [showScanActivity, setShowScanActivity] = useState(false);
  const [selectedScan, setSelectedScan] = useState<number | string | null>(
    null
  );
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadModalSource, setDownloadModalSource] = useState<number | string | null>(null);

  const handleScanDataDownload = () => {
    setShowDownloadModal(true);
    setDownloadModalSource("dashboard");
  }

  const handleExportCsv = () => {
    setShowDownloadModal(true);
    setDownloadModalSource("report");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Dashboard</h1>
          <p className="text-gray-600">
            Monitor and manage Vital Scan usage at scale
          </p>
        </div>
        <Button
          onClick={handleScanDataDownload}
          className="gap-2 bg-[#0F345A] hover:bg-[#0F345A]/90 text-white cursor-pointer"
        >
          <Database className="w-4 h-4" />
          Download Scan Data
        </Button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Scans Allocated</CardTitle>
            <BarChart3 className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            {loadingAllocated ? (
              <div className="h-8 w-28 bg-gray-200 rounded animate-pulse" />
            ) : (
              <>
                <div className="text-2xl">{totalAllocatedData}</div>
                <p className="text-xs text-gray-500 mt-1">System capacity</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Total Scans Used</CardTitle>
            <Activity className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            {loadingUsed ? (
              <div className="h-8 w-28 bg-gray-200 rounded animate-pulse" />
            ) : (
              <>
                <div className="text-2xl">{totalUsedData}</div>
                <p className="text-xs text-gray-500 mt-1">
                  {totalScansUsedRaw?.utilization_percentage}% utilized
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Scans Used Today</CardTitle>
            <TrendingUp className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            {loadingUsedToday ? (
              <div className="h-8 w-28 bg-gray-200 rounded animate-pulse" />
            ) : (
              <>
                <div className="text-2xl">{usedTodayData}</div>
                <p className={`${scansTodayRaw?.change_from_yesterday?.includes('-') ? 'text-orange-600' : 'text-green-600'} text-xs mt-1`}>
                  {scansTodayRaw?.change_from_yesterday} from yesterday
                </p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Remaining Scans</CardTitle>
            <BarChart3 className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            {loadingRemaining ? (
              <div className="h-8 w-28 bg-gray-200 rounded animate-pulse" />
            ) : (
              <>
                <div className="text-2xl">{remainingData}</div>
                <p className="text-xs text-gray-500 mt-1">Available capacity</p>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm">Active Users</CardTitle>
            <Users className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            {loadingActiveUsers ? (
              <div className="h-8 w-28 bg-gray-200 rounded animate-pulse" />
            ) : (
              <>
                <div className="text-2xl">{activeUsersData}</div>
                <p className="text-xs text-gray-500 mt-1">
                  Field managers & staff
                </p>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Utilization Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart - Daily Usage */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Daily Scan Usage</CardTitle>
            <p className="text-sm text-gray-500">Last 8 days trend</p>
          </CardHeader>
          <CardContent>
            {chartLoading ? (
              <div className="h-[300px] w-full bg-gray-100 rounded animate-pulse" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={dailyUsageData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="scans"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    name="Scans"
                  />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Donut Chart - Usage by Sales Manager */}
        <Card>
          <CardHeader>
            <CardTitle>Usage by Sales Manager</CardTitle>
            <p className="text-sm text-gray-500">Total distribution</p>
          </CardHeader>
          <CardContent>
            {loadingTopScans ? (
              <div className="h-[300px] w-full bg-gray-100 rounded animate-pulse" />
            ) : (
              <>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={usageBySalesManager}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={90}
                      paddingAngle={5}
                      dataKey="value"
                      nameKey="name"
                    >
                      {usageBySalesManager?.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>

                <div className="mt-4 space-y-2">
                  {usageBySalesManager?.map((manager, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between text-sm"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: manager.fill }}
                        />
                        <span className="capitalize">{manager.name}</span>
                      </div>
                      <span>{manager.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Daily Utilization Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Daily Utilization</CardTitle>
              <p className="text-sm text-gray-500">
                Recent user activity and limits
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              className="gap-2 cursor-pointer"
              onClick={handleExportCsv}
            >
              <Download className="w-4 h-4" />
              Export CSV
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            // show a few skeleton rows
            <div className="space-y-2">
              {[...Array(6)]?.map((_, i) => (
                <div
                  key={i}
                  className="h-10 bg-gray-100 animate-pulse rounded"
                />
              ))}
            </div>
           ) : data.length === 0 ? (
              <div className="text-sm text-center text-gray-500">No daily utilization found.</div>
           ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>User Name</TableHead>
                  <TableHead>Sales Field Manager</TableHead>
                  <TableHead>Scans Used</TableHead>
                  <TableHead>Assigned Limit</TableHead>
                  <TableHead>Remaining Limit</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.map((row, idx) => (
                  <TableRow key={idx}>
                    <TableCell>{row.date}</TableCell>
                    <TableCell className="capitalize">{row.userName}</TableCell>
                    <TableCell className="capitalize">{row.salesManager ?? "—"}</TableCell>
                    <TableCell>{row.scansUsed.toLocaleString()}</TableCell>
                    <TableCell>{row.assignedLimit.toLocaleString()}</TableCell>
                    <TableCell>
                      <span
                        className={
                          row.remainingLimit < row.assignedLimit * 0.25
                            ? "text-red-600"
                            : "text-green-600"
                        }
                      >
                        {row.remainingLimit.toLocaleString()}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      {/* Scan Activity - Expandable Section */}
      <Card>
        <CardHeader>
          <button
            onClick={() => setShowScanActivity(!showScanActivity)}
            className="w-full flex items-center justify-between text-left"
          >
            <div>
              <CardTitle className="text-start">Scan Activity</CardTitle>
              <p className="text-sm text-gray-500 text-left">
                Individual scan records and summaries
              </p>
            </div>
            {showScanActivity ? (
              <ChevronUp className="w-5 h-5 cursor-pointer" />
            ) : (
              <ChevronDown className="w-5 h-5 cursor-pointer" />
            )}
          </button>
        </CardHeader>
        {showScanActivity && (
          <CardContent>
            {loadingScansSummary ? (
              <div className="space-y-2">
                {[...Array(6)]?.map((_, i) => (
                  <div
                    key={i}
                    className="h-10 bg-gray-100 animate-pulse rounded"
                  />
                ))}
              </div>
            ) : scans.length === 0 ? (
              <div className="text-sm text-center text-gray-500">No scans found.</div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scan ID</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>User</TableHead>
                    <TableHead>Device</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {scans?.map((scan) => (
                    <TableRow key={scan.id}>
                      <TableCell>{scan.scanId}</TableCell>
                      <TableCell>
                        {scan.date} {scan.time}
                      </TableCell>
                      <TableCell className="capitalize">{scan.userName}</TableCell>
                      <TableCell>{scan.device ?? "—"}</TableCell>
                      <TableCell>
                        <Badge
                        className="capitalize"
                          variant={
                            scan.status === "completed"
                              ? "default"
                              : scan.status === "pending"
                              ? "secondary"
                              : "destructive"
                          }
                        >
                          {scan.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="gap-2 cursor-pointer"
                           onClick={() => setSelectedScan(scan.id)}
                          disabled={scan.status !== "completed"}
                        >
                          <Eye className="w-4 h-4" />
                          View Summary
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </CardContent>
        )}
      </Card>

      {/* Scan Summary Modal */}
      {selectedScan && (
        <ScanSummaryModal
        scanId={Number(selectedScan)}
        onClose={() => setSelectedScan(null)}
        />
      )}
      {/* // scan={mockScans.find((s) => s.id === selectedScan)!} */}

      {/* Download Scan Data Modal */}
      {showDownloadModal && (
        <DownloadScanDataModal onClose={() => setShowDownloadModal(false)} downloadModalSource={downloadModalSource} />
      )}
    </div>
  );
}
