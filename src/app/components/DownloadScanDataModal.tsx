import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Calendar, Download, AlertCircle } from 'lucide-react';
import { mockScans } from '../data/mockData';
import { toast } from 'sonner';
import {fetchDailyScanReport } from '../../services/dailyUtilizationApi'
import { downloadScansCsv, getFileLength } from '../../services/dashboardApi';


interface DownloadScanDataModalProps {
  onClose: () => void;
  downloadModalSource?: number | string | null;
}

export default function DownloadScanDataModal({ onClose, downloadModalSource }: DownloadScanDataModalProps) {
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [estimatedScans, setEstimatedScans] = useState(0);
  const [validationError, setValidationError] = useState('');

  // Calculate estimated scans based on date range
 useEffect(() => {
  if (!fromDate || !toDate) {
    setEstimatedScans(0);
    return;
  }

  const controller = new AbortController();

  const fetchLength = async () => {
    try {
      const res = await getFileLength(fromDate, toDate, downloadModalSource === "dashboard" ? 'scan' : 'user', controller.signal);
      const length = res?.count
      setEstimatedScans(Number(length ?? 0));
    } catch (err: any) {
      if (err?.name === 'AbortError') return;
      console.error('getFileLength failed:', err);
      setEstimatedScans(0);
    }
  };

  fetchLength();
  return () => controller.abort();
}, [fromDate, toDate]);

  // Preset date range handlers
  const setPresetRange = (days: number) => {
    const today = new Date();
    const from = new Date();
    
    if (days === 0) {
      // Today
      setFromDate(formatDate(today));
      setToDate(formatDate(today));
    } else {
      // Last N days
      from.setDate(today.getDate() - days);
      setFromDate(formatDate(from));
      setToDate(formatDate(today));
    }
    setValidationError('');
  };


  const validateDateRange = (): boolean => {
    if (!fromDate || !toDate) {
      setValidationError('Please select both From and To dates');
      return false;
    }

    const from = new Date(fromDate);
    const to = new Date(toDate);

    if (from > to) {
      setValidationError('From Date must be before or equal to To Date');
      return false;
    }

    // Check if date range exceeds 90 days
    const daysDiff = Math.ceil((to.getTime() - from.getTime()) / (1000 * 60 * 60 * 24));
    if (daysDiff > 90) {
      setValidationError('Date range cannot exceed 90 days');
      return false;
    }

    if (estimatedScans === 0) {
      setValidationError('No scans found in the selected date range');
      return false;
    }

    setValidationError('');
    return true;
  };

  const formatDate = (date: Date): string => {
    return date.toISOString().split('T')[0];
  };


const handleDownload = async () => {
  if (!validateDateRange()) return;

  setIsDownloading(true);
  const controller = new AbortController();

  try {
    let result: any;
    if (downloadModalSource === "dashboard") {
      result = await downloadScansCsv(fromDate, toDate, controller.signal);
    } else {
      result = await fetchDailyScanReport({
        is_export: 1,
        start_date: fromDate,
        end_date: toDate,
      });
    }

    const url = window.URL.createObjectURL(result);
    const link = document.createElement('a');
    link.href = url;
    const fileName = downloadModalSource === "dashboard" 
      ? `dashboard-scan-data-${fromDate}-to-${toDate}.csv`
      : `vital-scan-data-${fromDate}-to-${toDate}.csv`;
    link.download = fileName;
    link.click();
    window.URL.revokeObjectURL(url);

    toast.success('Vital Scan data downloaded successfully');
    onClose();
  } catch (err: any) {
    console.error("Download failed:", err);
    toast.error("Failed to download scan data. Please try again.");
  } finally {
    setIsDownloading(false);
  }
};

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Download Vital Scan Data</DialogTitle>
          <DialogDescription>
            Select a date range to download all Vital Scan results in CSV format.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Date Range Selection */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="from-date">From Date *</Label>
              <div className="relative">
                <Input
                  id="from-date"
                  type="date"
                  value={fromDate}
                  onChange={(e) => {
                    setFromDate(e.target.value);
                    setValidationError('');
                  }}
                  className="pl-10"
                />
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="to-date">To Date *</Label>
              <div className="relative">
                <Input
                  id="to-date"
                  type="date"
                  value={toDate}
                  onChange={(e) => {
                    setToDate(e.target.value);
                    setValidationError('');
                  }}
                  className="pl-10"
                />
                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Preset Options */}
          <div>
            <Label className="mb-2 block">Quick Select</Label>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPresetRange(0)}
              >
                Today
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPresetRange(7)}
              >
                Last 7 Days
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setPresetRange(30)}
              >
                Last 30 Days
              </Button>
            </div>
          </div>

          {/* Estimated Scans */}
          {fromDate && toDate && !validationError && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center gap-2">
                <Download className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm">
                    <strong>{estimatedScans.toLocaleString()}</strong> scan{estimatedScans !== 1 ? 's' : ''} found in selected range
                  </p>
                  <p className="text-xs text-gray-600">
                    Date range: {fromDate} to {toDate}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Validation Error */}
          {validationError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div className="text-sm text-red-700">
                <p>{validationError}</p>
              </div>
            </div>
          )}

          {/* Info Box */}
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
            <h4 className="text-sm mb-2">CSV File Structure:</h4>
            <ul className="text-xs text-gray-700 space-y-1 list-disc list-inside">
              <li>Complete vital signs (Heart Rate, BP, SpO2, Temperature, Respiratory Rate)</li>
              <li>Risk scores (Cardiovascular, Metabolic, Psychological, Blood Biomarkers)</li>
              <li>Physical measurements (BMI, Body Shape Index, Facial Skin Age)</li>
              <li>Physiological data (Heart Rate Variability, Cardiac Workload)</li>
              <li>Overall health score and risk category</li>
            </ul>
            <p className="text-xs text-gray-500 mt-2">
              <strong>Note:</strong> Date range cannot exceed 90 days
            </p>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose} disabled={isDownloading}>
            Cancel
          </Button>
          <Button
            onClick={handleDownload}
            disabled={isDownloading || !fromDate || !toDate}
            className="gap-2 bg-[#0F345A] hover:bg-[#0F345A]/90 text-white"
          >
            {isDownloading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Preparing your file...
              </>
            ) : (
              <>
                <Download className="w-4 h-4" />
                Download CSV
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}