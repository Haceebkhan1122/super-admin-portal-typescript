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
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { User } from '../data/mockData';
import API from '../../services/httpservice';

interface AddUserModalProps {
  onClose: () => void;
  fetchedUsers: () => void;
}

export default function AddUserModal({ onClose, fetchedUsers }: AddUserModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    salesManager: '',
    totalScanLimit: null,
    scansUsed: 0,
    status: 'active' as const,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const salesManagers = ['Sarah Johnson', 'Michael Chen', 'David Lee'];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    }

    if (!formData.salesManager) {
      newErrors.salesManager = 'Sales manager is required';
    }

    if (formData.totalScanLimit <= 0) {
      newErrors.totalScanLimit = 'Scan limit must be greater than 0';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (!validate()) {
  //     return;
  //   }

  //   onAdd(formData);
  //   onClose();
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    console.log(formData, "formData")
    const payload = {
      name: formData?.name,
      email: formData?.email,
      phone: formData?.mobile,
      user_scan_limit: formData?.totalScanLimit
    }
    try {
      const resp = await API.post(`/add-new-user`, payload);
      if (resp?.status == 200) {
        fetchedUsers();
        onClose();
      }
    } catch (error) {
      onClose();
      console.log(error)
    }
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="w-[90%] sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New User</DialogTitle>
          <DialogDescription>
            Enter the details of the new user to add them to the system.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">

            {/* Name & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="John Doe"
                />
                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="john@company.com"
                />
                {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
              </div>
            </div>

            {/* Mobile & Sales Manager */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number *</Label>
                <Input
                maxLength={11}
                  id="mobile"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  placeholder="+1 234-567-8900"
                />
                {errors.mobile && <p className="text-sm text-red-600">{errors.mobile}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="salesManager">Sales Field Manager *</Label>
                <Select
                  value={formData.salesManager}
                  onValueChange={(value) => setFormData({ ...formData, salesManager: value })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select manager" />
                  </SelectTrigger>
                  <SelectContent>
                    {salesManagers?.map((manager) => (
                      <SelectItem key={manager} value={manager}>
                        {manager}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.salesManager && <p className="text-sm text-red-600">{errors.salesManager}</p>}
              </div>
            </div>

            {/* Total Scan Limit */}
            <div className="space-y-2">
              <Label htmlFor="scanLimit">Total Scan Limit *</Label>
              <Input
                id="scanLimit"
                type="number"
                value={formData.totalScanLimit}
                onChange={(e) =>
                  setFormData({ ...formData, totalScanLimit: parseInt(e.target.value) || 0 })
                }
                min="1"
              />
              {errors.totalScanLimit && (
                <p className="text-sm text-red-600">{errors.totalScanLimit}</p>
              )}
            </div>

          </div>

          {/* Footer Buttons */}
          <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:justify-end">
            <Button type="button" variant="outline" className="w-full sm:w-auto" onClick={onClose}>
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-full sm:w-auto bg-[#0F345A] hover:bg-[#0F345A]/90 text-white"
            >
              Add User
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>

  );
}