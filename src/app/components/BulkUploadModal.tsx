import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from './ui/dialog';
import { Button } from './ui/button';
import { Upload, Download, FileSpreadsheet, CheckCircle2, AlertCircle } from 'lucide-react';
import API from '../../services/httpservice';

interface BulkUploadModalProps {
  onClose: () => void;
  fetchedUsers: () => void;

}

export default function BulkUploadModal({ onClose, fetchedUsers }: BulkUploadModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadComplete, setUploadComplete] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setUploadComplete(false);
    }
  };

  console.log(file, "ssssss")

  const handleDownloadTemplate = () => {
    // Create a sample CSV template
    const csvContent = [
      ['Name', 'Email', 'Mobile', 'Sales Manager', 'Total Scan Limit'],
      ['John Doe', 'john@company.com', '+1 234-567-8900', 'Sarah Johnson', '5000'],
      ['Jane Smith', 'jane@company.com', '+1 234-567-8901', 'Michael Chen', '3000'],
    ]
      .map((row) => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'user_upload_template.csv';
    a.click();
  };

  const handleUpload = async () => {
  console.log(file, "filefile");

  if (!file) {
    alert("Please Upload CSV.");
    return;
  } 
  else {
    const payload = new FormData();
    payload.append("file", file); // ✅ yahan change

    try {
      setUploading(true);

      const resp = await API.post(`/add-user-bulk`, payload, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (resp?.status === 200) {
        fetchedUsers();
        onClose();
      }
    } catch (error) {
      console.log(error);
    } finally {
      setUploading(false);
    }
  }
};


return (
  <Dialog open={true} onOpenChange={onClose}>
    <DialogContent
      className="w-[90%] sm:max-w-2xl
              mt-10 sm:mt-16
              max-h-[90vh] overflow-auto"
    >
      <DialogHeader>
        <DialogTitle>Bulk Upload Users</DialogTitle>
        <DialogDescription>
          Upload a CSV file to add multiple users at once.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-6 py-4">
        {/* Instructions */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
          <h4 className="mb-2 font-medium">Upload Instructions:</h4>
          <ol className="list-decimal list-inside space-y-1 text-gray-700">
            <li>Download the CSV template below</li>
            <li>Fill in user details (Name, Email, Mobile, Sales Manager, Total Scan Limit)</li>
            <li>Save the file and upload it here</li>
            <li>All users will be created with "Active" status by default</li>
          </ol>
        </div>

        {/* Download Template */}
        <div className="flex items-center justify-center">
          <Button variant="outline" onClick={handleDownloadTemplate} className="gap-2 w-full sm:w-auto">
            <Download className="w-4 h-4" />
            Download CSV Template
          </Button>
        </div>

        {/* File Upload Area */}
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 sm:p-8">
          <div className="text-center">
            <FileSpreadsheet className="w-12 h-12 text-gray-400 mx-auto mb-4" />

            {!file && (
              <>
                <p className="mb-4 text-gray-600 text-sm sm:text-base">
                  Drag and drop your CSV file here, or click to browse
                </p>
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileChange}
                  className="hidden"
                  id="csv-upload"
                />
                <label htmlFor="csv-upload" className="w-full sm:w-auto">
                  <Button variant="outline" className="gap-2 w-full sm:w-auto" asChild>
                    <span>
                      <Upload className="w-4 h-4" />
                      Choose File
                    </span>
                  </Button>
                </label>
              </>
            )}

            {file && !uploadComplete && (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-sm sm:text-base">
                  <FileSpreadsheet className="w-5 h-5 text-green-600" />
                  <span>{file.name}</span>
                </div>
                <Button variant="ghost" size="sm" className="w-full sm:w-auto" onClick={() => setFile(null)}>
                  Change File
                </Button>
              </div>
            )}

            {uploadComplete && (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-green-600">
                  <CheckCircle2 className="w-8 h-8" />
                  <span>Upload Complete!</span>
                </div>
                <p className="text-sm text-gray-600">{`Successfully uploaded ${file?.name}`}</p>
                <div className="bg-green-50 border border-green-200 rounded p-3 text-sm text-green-700">
                  <p>
                    <strong>2 users</strong> have been added successfully
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Warnings */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex gap-3 text-sm sm:text-base">
          <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div className="text-gray-700">
            <p className="mb-1">
              <strong>Important:</strong> Make sure your CSV file follows the exact format in the template.
            </p>
            <p>Invalid rows will be skipped and reported after upload.</p>
          </div>
        </div>
      </div>

      <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:justify-end">
        <Button variant="outline" className="w-full sm:w-auto" onClick={onClose}>
          {uploadComplete ? 'Close' : 'Cancel'}
        </Button>
        {!uploadComplete && (
          <Button
            onClick={handleUpload}
            className="w-full sm:w-auto bg-[#0F345A] hover:bg-[#0F345A]/90 text-white"
          >
            {uploading ? 'Uploading...' : 'Upload Users'}
          </Button>
        )}
      </DialogFooter>
    </DialogContent>
  </Dialog>

);
}