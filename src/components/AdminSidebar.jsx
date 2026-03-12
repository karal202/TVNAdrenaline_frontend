// src/components/AdminSidebar.js - MÀU XANH DƯƠNG ĐẬM (Blue 900) - WHITE ICONS
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, Users, UserCog, Building2, 
  Syringe, Calendar, Bell, Settings, 
  LogOut, ChevronRight, Activity, Shield
} from 'lucide-react';
import { logout, getCurrentUser } from '../utils/api';
import toast from 'react-hot-toast';

export default function AdminSidebar() {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    if (window.confirm('Bạn có chắc muốn đăng xuất?')) {
      logout();
      toast.success('Đã đăng xuất');
      navigate('/login');
    }
  };

  const menuItems = [
    {
      title: 'Dashboard',
      icon: LayoutDashboard,
      path: '/admin/dashboard'
    },
    {
      title: 'Quản Lý Users',
      icon: Users,
      path: '/admin/users'
    },
    {
      title: 'Quản Lý Staff',
      icon: UserCog,
      path: '/admin/staff'
    },
    {
      title: 'Quản Lý Trung Tâm',
      icon: Building2,
      path: '/admin/centers'
    },
    {
      title: 'Quản Lý Vaccine',
      icon: Syringe,
      path: '/admin/vaccines'
    },
    {
      title: 'Quản Lý Đặt Lịch',
      icon: Calendar,
      path: '/admin/bookings'
    },
    {
      title: 'Thông Báo',
      icon: Bell,
      path: '/admin/notifications'
    }
  ];

  return (
    <div className="w-72 bg-blue-900 text-white h-screen fixed left-0 top-0 flex flex-col shadow-2xl">
      {/* Header */}
      <div className="p-6 border-b border-blue-800">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-blue-700 rounded-2xl flex items-center justify-center">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold">TVN Adrenaline</h1>
            <p className="text-xs text-blue-300">Admin Panel</p>
          </div>
        </div>
        
        {/* User info */}
        <div className="bg-blue-800/50 rounded-xl p-3 border border-blue-700">
          <p className="text-sm font-semibold truncate">{user?.name}</p>
          <p className="text-xs text-blue-300">Administrator</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative ${
                  isActive
                    ? 'bg-blue-700 text-white shadow-lg scale-105'
                    : 'text-blue-200 hover:bg-blue-800/50 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className="w-5 h-5 text-white" />
                  <span className="font-medium flex-1">{item.title}</span>
                  {isActive && <ChevronRight className="w-4 h-4 text-white" />}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-blue-800">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 bg-red-600/20 text-red-300 rounded-xl hover:bg-red-600/30 transition-all duration-200 group"
        >
          <LogOut className="w-5 h-5 text-white" />
          <span className="font-medium">Đăng xuất</span>
        </button>
      </div>
    </div>
  );
}