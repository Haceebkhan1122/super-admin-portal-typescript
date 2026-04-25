import { useEffect, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import {
  UserPlus,
  Upload,
  Download,
  Search,
} from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { User } from "../data/mockData";
import AddUserModal from "./AddUserModal";
import EditUserModal from "./EditUserModal";
import UserDetailDrawer from "./UserDetailDrawer";
import BulkUploadModal from "./BulkUploadModal";
import API from "../../services/httpservice";

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>();
  const [currentPage, setCurrentPage] = useState(1);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddUser, setShowAddUser] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [viewingUser, setViewingUser] = useState<User | null>(null);
  const [showBulkUpload, setShowBulkUpload] = useState(false);
  const [deletingUser, setDeletingUser] = useState<User | null>(null);
  const isInitialLoadRef = useRef(true);

  const handleEditUser = (updatedUser: User) => {
    setUsers(users?.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const handleToggleStatus = (userId: string) => {
    setUsers(
      users?.map((u) =>
        u.id === userId
          ? { ...u, status: u.status === "active" ? "inactive" : "active" }
          : u
      )
    );
  };

  const handleResetUsage = (userId: string) => {
    setUsers(users?.map((u) => (u.id === userId ? { ...u, scansUsed: 0 } : u)));
  };

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((u) => u.id !== userId));
    setDeletingUser(null);
  };

  const fetchedUsers = async (page = 1, { replace = true } = {}) => {
    try {
      setLoading(true);

      const resp = await API.get(`/add-new-user?page=${page}`);

      if (resp?.status === 200) {
        setUsers(resp?.data?.data); // any[] state ke saath direct set
        setCurrentPage(resp?.data?.pagination?.current_page);
        setLastPage(resp?.data?.pagination?.last_page);

        const params = new URLSearchParams(window.location.search);
        params.set("page", String(page));

        const newUrl = params.toString()
          ? `${window.location.pathname}?${params.toString()}`
          : window.location.pathname;

        if (replace) window.history.replaceState(null, "", newUrl);
        else window.history.pushState(null, "", newUrl);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadUsers = async () => {
    try {
      const resp = await API.get("/users-download", {
        responseType: "blob", // 🔥 important
      });

      if (resp?.status === 200) {
        // Create blob
        const blob = new Blob([resp.data], { type: "text/csv;charset=utf-8;" });

        // Create download URL
        const url = window.URL.createObjectURL(blob);

        // Create hidden anchor
        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", "users.csv"); // 👈 file name

        document.body.appendChild(link);
        link.click();

        // Cleanup
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      }
    } catch (error) {
      console.log(error);
    }
  };

 useEffect(() => {
  const params = new URLSearchParams(window.location.search);
  const page = parseInt(params.get("page") || "1", 10) || 1;

  // Always set page in URL if missing
  if (!params.get("page")) {
    params.set("page", "1");
    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.replaceState(null, "", newUrl);
  }

  fetchedUsers(page, { replace: true }).finally(() => {
    isInitialLoadRef.current = false;
  });
// eslint-disable-next-line react-hooks/exhaustive-deps
}, []);

  // pagination handlers
  const handlePrev = () => {
    if (currentPage > 1) {
      const newPage = currentPage - 1;
      // push so user can use Back/Forward between pages
      fetchedUsers(newPage, { replace: false });
    }
  };

  const handleNext = () => {
    if (currentPage < lastPage) {
      const newPage = currentPage + 1;
      fetchedUsers(newPage, { replace: false });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Users</h1>
          <p className="text-gray-600">Manage users and scan allocations</p>
        </div>
      </div>

      {/* Actions Bar */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search Input */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search users by name, email, or sales manager..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 w-full"
              />
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
              <Button
                onClick={() => setShowAddUser(true)}
                className="gap-2 bg-[#0F345A] hover:bg-[#0F345A]/90 text-white w-full sm:w-auto"
              >
                <UserPlus className="w-4 h-4" />
                Add User
              </Button>
              <Button
                onClick={() => setShowBulkUpload(true)}
                variant="outline"
                className="gap-2 w-full sm:w-auto"
              >
                <Upload className="w-4 h-4" />
                Bulk Upload
              </Button>
              <Button
                onClick={handleDownloadUsers}
                variant="outline"
                className="gap-2 w-full sm:w-auto"
              >
                <Download className="w-4 h-4" />
                Download
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Users Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Users ({users?.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email / Mobile</TableHead>
                <TableHead>Sales Manager</TableHead>
                <TableHead>Total Scan Limit</TableHead>
                <TableHead>Scans Used</TableHead>
                <TableHead>Remaining Scans</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users
                ?.filter((user) => {
                  if (!searchQuery) return true; // agar query empty ho to sab show karo
                  const query = searchQuery.toLowerCase();
                  return (
                    user?.name?.toLowerCase().includes(query) ||
                    user?.email?.toLowerCase().includes(query) ||
                    user?.number?.includes(query)
                  );
                })
                ?.map((user, idx) => (
                  <TableRow key={user?.id}>
                    <TableCell>{user?.name}</TableCell>
                    <TableCell>
                      <p>{user?.email || "-"}</p>
                      <p className="text-gray-500">{user?.number}</p>
                    </TableCell>
                    <TableCell>Sarah Johnson</TableCell>
                    <TableCell>{user?.user_scan_limit}</TableCell>
                    <TableCell>{user?.Scans_used}</TableCell>
                    <TableCell>{user?.remaining_scans}</TableCell>
                    <TableCell>
                      <Badge variant={user.status ? "default" : "secondary"}>
                        {user?.status ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {/* Actions */}
                    </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
          {!users?.length > 0 && (
            <div>
              <p style={{ textAlign: "center", paddingTop: "30px" }}>
                Users not found.
              </p>
            </div>
          )}
          {/* Pagination UI */}
          <div className="flex items-center justify-between mt-4">
            <Button
              variant="outline"
              onClick={handlePrev}
              disabled={currentPage === 1 || loading}
            >
              Previous
            </Button>

            <span className="text-sm">
              Page {currentPage} of {lastPage}
            </span>

            <Button
              variant="outline"
              onClick={handleNext}
              disabled={currentPage === lastPage || loading}
            >
              Next
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Modals and Drawers */}
      {showAddUser && (
        <AddUserModal
          onClose={() => setShowAddUser(false)}
          fetchedUsers={fetchedUsers}
        />
      )}

      {editingUser && (
        <EditUserModal
          user={editingUser}
          onClose={() => setEditingUser(null)}
          onSave={handleEditUser}
        />
      )}

      {viewingUser && (
        <UserDetailDrawer
          user={viewingUser}
          onClose={() => setViewingUser(null)}
        />
      )}

      {showBulkUpload && (
        <BulkUploadModal
          onClose={() => setShowBulkUpload(false)}
          fetchedUsers={fetchedUsers}
        />
      )}

      {deletingUser && (
        <AlertDialog open={true} onOpenChange={() => setDeletingUser(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete User</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to delete{" "}
                <strong>{deletingUser.name}</strong>? This action cannot be
                undone. This will permanently remove the user and their{" "}
                {deletingUser.scansUsed.toLocaleString()} scan records from the
                system.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setDeletingUser(null)}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => handleDeleteUser(deletingUser.id)}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete User
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
}