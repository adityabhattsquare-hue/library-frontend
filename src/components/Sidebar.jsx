"use client";

import Link from "next/link";
import { Users, IndianRupee, LayoutDashboard, BarChart, BookOpen, Settings, LogOut, ChevronRight, Library } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export default function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const {user} = useSelector((state)=>state.auth)
   const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // console.log(user)
  const menu = [
    { name: "Dashboard", icon: <LayoutDashboard size={20} />, path: "/dashboard/owner" },
    { name: "Students", icon: <Users size={20} />, path: "/dashboard/owner/student" },
    { name: "Seats", icon: <BookOpen size={20} />, path: "/dashboard/owner/seats" },
    { name: "Fees", icon: <IndianRupee size={20} />, path: "/dashboard/owner/fees" },
    { name: "Analytics", icon: <BarChart size={20} />, path: "/dashboard/owner/analytics" },
  ];

  const secondaryMenu = [
    { name: "Settings", icon: <Settings size={20} />, path: "/dashboard/owner/settings" },
    { name: "Logout", icon: <LogOut size={20} />, path: "/logout" },
  ];

  return (
    <div className={`bg-gradient-to-b from-gray-900 to-black text-white min-h-screen flex flex-col transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`}>
      {/* Header */}
      <div className="p-6 border-b border-gray-800">
        <div className="flex items-center justify-between">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Library size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  {user?.libraryname || "Library Dashboard"}
                </h1>
                <p className="text-xs text-gray-400">Owner Dashboard</p>
              </div>
            </div>
          )}
          {collapsed && (
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mx-auto">
              <Library size={24} className="text-white" />
            </div>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-2 hover:bg-gray-800 rounded-lg transition-colors"
          >
            <ChevronRight className={`transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} size={20} />
          </button>
        </div>
      </div>

      {/* User Profile (only show when expanded) */}
      {!collapsed && (
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
              <span className="font-bold text-lg">LO</span>
            </div>
            <div>
              <h3 className="font-semibold">{user?.name}</h3>
              <p className="text-sm text-gray-400">{user?.email}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Menu */}
      <nav className="flex-1 p-4">
        <div className="space-y-1">
          {menu.map((item) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative
                  ${isActive 
                    ? 'bg-gradient-to-r from-blue-900/40 to-purple-900/40 border-l-4 border-blue-500 shadow-lg' 
                    : 'hover:bg-gray-800/50 hover:translate-x-1'
                  }`}
              >
                <div className={`p-2 rounded-lg ${isActive ? 'bg-blue-500/20 text-blue-400' : 'text-gray-400 group-hover:text-white'}`}>
                  {item.icon}
                </div>
                {!collapsed && (
                  <>
                    <span className={`font-medium ${isActive ? 'text-white' : 'text-gray-300 group-hover:text-white'}`}>
                      {item.name}
                    </span>
                    {isActive && (
                      <div className="absolute right-4 w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
                    )}
                  </>
                )}
                {collapsed && (
                  <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                    {item.name}
                  </div>
                )}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Stats Section (only show when expanded) */}
      {!collapsed && (
        <div className="p-4 border-t border-gray-800">
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-xl p-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-400">Total Students</span>
              <span className="text-blue-400 font-bold">247</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full h-2" style={{ width: '85%' }}></div>
            </div>
            <div className="flex justify-between items-center mt-2">
              <span className="text-sm text-gray-400">Monthly Revenue</span>
              <span className="text-green-400 font-bold">₹85,430</span>
            </div>
          </div>
        </div>
      )}

      {/* Secondary Menu */}
      <div className="p-4 border-t border-gray-800">
        <div className="space-y-1">
          {secondaryMenu.map((item) => (
            <Link
              key={item.name}
              href={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors hover:bg-gray-800/50 ${
                item.name === 'Logout' ? 'hover:text-red-400' : ''
              }`}
            >
              <div className={`p-2 rounded-lg ${item.name === 'Logout' ? 'text-red-400/70' : 'text-gray-400'}`}>
                {item.icon}
              </div>
              {!collapsed && (
                <span className={`${item.name === 'Logout' ? 'text-red-400' : 'text-gray-300'}`}>
                  {item.name}
                </span>
              )}
              {collapsed && item.name === 'Logout' && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-red-400 text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.name}
                </div>
              )}
            </Link>
          ))}
        </div>
      </div>

      {/* Collapsed Indicator */}
      {collapsed && (
        <div className="p-4 text-center">
          <div className="text-xs text-gray-500">Click arrow to expand</div>
        </div>
      )}
    </div>
  );
}