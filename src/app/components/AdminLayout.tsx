import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, LogOut, Menu as MenuIcon, X } from 'lucide-react';
import { Menu } from '@headlessui/react';

import Dashboard from './Dashboard';
import UsersPage from './UsersPage';
import logo from '../../assets/logo.png';
import { useAuth } from '../../context/AuthContext';
interface AdminLayoutProps {
  onLogout: () => void;
  defaultPage?: 'dashboard' | 'users';
}

export default function AdminLayout({
  onLogout,
  defaultPage = 'dashboard',
}: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
const { user, token, logout } = useAuth();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 🔹 Current Page
  const currentPage = location.pathname === '/users' ? 'users' : defaultPage;

  // 🔹 Render Page
  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'users':
        return <UsersPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= HEADER ================= */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 w-full">
        <div className="flex items-center justify-between px-4 sm:px-6 py-2 sm:py-3">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Meri Sehat" className="h-8 sm:h-10" />
          </div>

          <div className="flex items-center gap-3">
            {/* Desktop user info */}
            <div className="hidden sm:block text-right">
              <p className="text-sm">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
            </div>

            {/* Desktop logout */}
            <button
              onClick={onLogout}
              className="hidden sm:flex items-center gap-1 px-3 py-1 text-sm border border-gray-300 rounded hover:bg-gray-100 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="sm:hidden p-2 rounded hover:bg-gray-100"
            >
              <MenuIcon className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* ================= MOBILE OVERLAY ================= */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-30 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* ================= SIDEBAR ================= */}
        <aside
          className={` 
            fixed lg:sticky top-[63px] left-0 z-40
            h-[calc(100vh-73px)]
            w-64
            bg-white border-r border-gray-200
            transform transition-transform duration-300 ease-in-out
            ${isSidebarOpen ? 'translate-x-0 w-auto' : '-translate-x-full '}
            lg:translate-x-0
          `}
        >
          {/* Mobile Close Button */}
          <div className="flex items-center justify-between p-4 lg:hidden">
            <span className="font-semibold text-white">Menu</span>
            <button onClick={() => setIsSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="p-4 space-y-2">
            {/* Dashboard */}
            <button
              onClick={() => {
                navigate('/dashboard');
                setIsSidebarOpen(false);
              }}
              className={`flex items-center gap-3 p-3 w-full cen01 rounded-lg transition-colors cursor-pointer ${
                currentPage === 'dashboard'
                  ? 'bg-[#0F345A] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span className='hideMobile'>Dashboard</span>
            </button>

            {/* Users */}
            <button
              onClick={() => {
                navigate('/users');
                setIsSidebarOpen(false);
              }}
              className={`flex items-center w-full gap-3 cen01 p-3 rounded-lg transition-colors ${
                currentPage === 'users'
                  ? 'bg-[#0F345A] text-white'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Users className="w-5 h-5" />
              <span className='hideMobile'>Users</span>
            </button>

            {/* Mobile Logout */}
            <button
              onClick={onLogout}
              className="flex lg:hidden items-center gap-3 p-3 w-full rounded-lg text-red-600 hover:bg-red-50"
            >
              <LogOut className="w-5 h-5" />
             <span className='hideMobile'> Logout</span>
            </button>
          </nav>
        </aside>

        {/* ================= MAIN CONTENT ================= */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}
