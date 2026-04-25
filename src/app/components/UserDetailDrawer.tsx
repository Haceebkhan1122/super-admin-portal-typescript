import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { User, mockScans } from '../data/mockData';
import { Download, Mail, Phone, User as UserIcon, Calendar, TrendingUp } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface UserDetailDrawerProps {
  user: User;
  onClose: () => void;
}

export default function UserDetailDrawer({ user, onClose }: UserDetailDrawerProps) {
  // Get scans for this user
  const userScans = mockScans.filter((scan) => scan.userId === user.id);

  // Mock usage trend data
  const usageTrend = [
    { date: 'Week 1', scans: 145 },
    { date: 'Week 2', scans: 198 },
    { date: 'Week 3', scans: 234 },
    { date: 'Week 4', scans: 289 },
  ];

  const utilizationPercent = (user.scansUsed / user.totalScanLimit) * 100;

  const handleDownload = () => {
    alert('User scan data download would be implemented here');
  };

  return (
    <Sheet open={true} onOpenChange={onClose}>
      <SheetContent className="w-full sm:max-w-2xl overflow-y-auto">
        <SheetHeader>
          <SheetTitle>User Details</SheetTitle>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Profile Summary */}
          <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-lg p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <UserIcon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-xl mb-1">{user.name}</h2>
                  <Badge variant={user.status === 'active' ? 'default' : 'secondary'}>
                    {user.status}
                  </Badge>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleDownload} className="gap-2">
                <Download className="w-4 h-4" />
                Download Data
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-gray-500" />
                <span>{user.email}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-gray-500" />
                <span>{user.mobile}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <UserIcon className="w-4 h-4 text-gray-500" />
                <span>Manager: {user.salesManager}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-500" />
                <span>Joined: {user.createdAt}</span>
              </div>
            </div>
          </div>

          {/* Usage Statistics */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Total Limit</p>
              <p className="text-2xl">{user.totalScanLimit.toLocaleString()}</p>
            </div>
            <div className="bg-green-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Scans Used</p>
              <p className="text-2xl">{user.scansUsed.toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">
                {utilizationPercent.toFixed(1)}% utilized
              </p>
            </div>
            <div className="bg-purple-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-1">Remaining</p>
              <p className="text-2xl">
                {(user.totalScanLimit - user.scansUsed).toLocaleString()}
              </p>
            </div>
          </div>

          {/* Usage Trend Chart */}
          <div className="bg-white border rounded-lg p-4">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              <h3 className="text-lg">Usage Trend</h3>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={usageTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="scans"
                  stroke="#3b82f6"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Recent Scan List */}
          <div className="bg-white border rounded-lg p-4">
            <h3 className="text-lg mb-4">Recent Scans</h3>
            {userScans.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Scan ID</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Time</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userScans.map((scan) => (
                    <TableRow key={scan.id}>
                      <TableCell>{scan.id}</TableCell>
                      <TableCell>{scan.date}</TableCell>
                      <TableCell>{scan.time}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            scan.status === 'completed'
                              ? 'default'
                              : scan.status === 'pending'
                              ? 'secondary'
                              : 'destructive'
                          }
                        >
                          {scan.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-center text-gray-500 py-8">No scans recorded yet</p>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
