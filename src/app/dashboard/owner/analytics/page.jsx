"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StatsCards from "@/components/StatsCards";
import FeeStatusChart from "@/components/FeeStatusChart";
import ShiftChart from "@/components/ShiftChart";
import RevenueChart from "@/components/RevenueChart";
import { AlertCircle, ArrowUpRight, TrendingUp, UserCheck, Users } from "lucide-react";

export default function AnalyticsPage() {
  const stats = {
    totalStudents: 120,
    paidStudents: 98,
    dueStudents: 22,
    monthlyRevenue: 48000,
  };

  const feeStatusData = [
    { name: "Paid", value: 98 },
    { name: "Due", value: 22 },
  ];

  const shiftData = [
    { name: "Morning", students: 70 },
    { name: "Evening", students: 50 },
  ];

  const revenueData = [
    { month: "Jan", revenue: 40000 },
    { month: "Feb", revenue: 42000 },
    { month: "Mar", revenue: 48000 },
  ];

   const statsCards = [
    {
      title: "Total Students",
      value: "120",
      icon: <Users className="text-blue-500" size={24} />,
      change: "+12.5%",
      trend: "up",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      detail: "Across all batches"
    },
    {
      title: "Active Students",
      value: "98",
      icon: <UserCheck className="text-green-500" size={24} />,
      change: "+8.2%",
      trend: "up",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      detail: "Currently enrolled"
    },
    {
      title: "Fee Due",
      value: "22",
      icon: <AlertCircle className="text-red-500" size={24} />,
      change: "-3.1%",
      trend: "down",
      color: "from-red-500 to-red-600",
      bgColor: "bg-red-50",
      detail: "Overdue payments"
    },
    {
      title: "Monthly Revenue",
      value: "₹48,000",
      icon: <TrendingUp className="text-purple-500" size={24} />,
      change: "+18.4%",
      trend: "up",
      color: "from-purple-500 to-purple-600",
      bgColor: "bg-purple-50",
      detail: "This month"
    }
  ];

  return (
    <DashboardLayout>
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.bgColor}`}>
                {card.icon}
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                card.trend === "up" ? "text-green-600" : "text-red-600"
              }`}>
                <ArrowUpRight size={16} className={card.trend === "down" ? "rotate-90" : ""} />
                {card.change}
              </div>
            </div>
            
            <div className="mb-2">
              <h3 className="text-sm font-medium text-gray-600 mb-1">{card.title}</h3>
              <p className="text-3xl font-bold text-gray-900">{card.value}</p>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{card.detail}</span>
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${card.color}`}></div>
            </div>
            
            {/* Progress bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full bg-gradient-to-r ${card.color} transition-all duration-500`}
                  style={{ 
                    width: card.title === "Total Students" ? "90%" : 
                           card.title === "Active Students" ? "82%" : 
                           card.title === "Fee Due" ? "18%" : 
                           "76%" 
                  }}
                ></div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <FeeStatusChart data={feeStatusData} />
        <ShiftChart data={shiftData} />
        <RevenueChart data={revenueData} />
      </div>
    </DashboardLayout>
  );
}
