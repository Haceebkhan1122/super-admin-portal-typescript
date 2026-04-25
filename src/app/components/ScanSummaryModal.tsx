import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Download, Heart, Activity, Droplet, Brain, TrendingUp } from 'lucide-react';
// import { Scan } from '../data/mockData';
import { Badge } from './ui/badge';
import { useEffect, useState } from 'react';
import { fetchScanById } from '../../services/summaryApi';
import { useScanSummary } from '../../hooks/useScanSummary';
import API from '../../services/httpservice';

interface ScanSummaryModalProps {
  scanId: number; 
  onClose: () => void;
}
// handleDownloadPDF
export default function ScanSummaryModal({ scanId, onClose }: ScanSummaryModalProps) {

const handleDownloadPDF = async () => {
  if (!scanId) return;

  try {
    const response = await API.get(`/health-scan/download/${scanId}`, {
      responseType: 'blob', // blob works fine for images
    });

    const blob = new Blob([response.data], { type: 'image/jpeg' }); // JPG
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `scan_${scanId}.jpg`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);

  } catch (err) {
    console.error('Download failed', err);
  }
};

  const { scan, loading, error } = useScanSummary(scanId);

  if (loading) return <p>Loading scan data...</p>;
  if (error || !scan) return <p>{error || 'Scan data not found.'}</p>;
  return (
 <Dialog open={true} onOpenChange={onClose}>
  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
    <DialogHeader>
      <div className="flex items-center justify-between">
        <div>
          <DialogTitle>Vital Scan Summary</DialogTitle>
          <DialogDescription className="sr-only">
            {/* Detailed health scan results for {scan.title} */}
          </DialogDescription>
          <p className="text-sm text-gray-500 mt-1">
            {scan.id} • {scan.data.datetime}
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={handleDownloadPDF} className="gap-2">
          <Download className="w-4 h-4" />
          Download PDF
        </Button>
      </div>
    </DialogHeader>

    <div className="space-y-6 mt-4">
      {scan.data.healthscan.map((section, i) => (
        <div key={i}>
          <div className="flex items-center gap-2 mb-4">
            {section.icon === 'Activity' && <Activity className="w-5 h-5 text-blue-600" />}
            {section.icon === 'Brain' && <Brain className="w-5 h-5 text-purple-600" />}
            {section.icon === 'Heart' && <Heart className="w-5 h-5 text-red-600" />}
            {section.icon === 'Droplet' && <Droplet className="w-5 h-5 text-red-500" />}
            {section.icon === 'TrendingUp' && <TrendingUp className="w-5 h-5 text-green-600" />}
            <h3 className="text-lg">{section.title}</h3>
          </div>

          <div className={`grid ${section.result.length > 3 ? 'grid-cols-2 md:grid-cols-3' : 'grid-cols-1 md:grid-cols-2'} gap-4`}>
            {section.result.map((r, idx) => (
              <div key={idx} className={`rounded-lg p-4 ${section.title.includes('Blood') ? 'bg-red-50' : section.title.includes('Metabolic') ? 'bg-green-50' : section.title.includes('Mental') ? 'bg-purple-50' : 'bg-blue-50'}`}>
                <p className="text-sm text-gray-600 mb-1">{r.title}</p>
                <p className="text-2xl">
                  {r.value} {r.unit && <span className="text-sm">{r.unit}</span>}
                </p>
                <Badge
                  variant="secondary"
                  className={`mt-2 ${r.is_normal ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}
                >
                  {r.tag}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </DialogContent>
</Dialog>

  );
}