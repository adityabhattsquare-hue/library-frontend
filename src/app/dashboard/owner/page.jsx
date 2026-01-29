"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { Users, UserCheck, AlertCircle, TrendingUp, ArrowUpRight, BookOpen, Calendar, Download, MoreVertical } from "lucide-react";
import { useState } from "react";

export default function OwnerDashboard() {
  const [timeRange, setTimeRange] = useState("monthly");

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

  const recentActivity = [
    { name: "Rajesh Kumar", action: "Paid monthly fee", time: "2 min ago", amount: "₹1,500", type: "payment" },
    { name: "Priya Sharma", action: "Enrolled in new batch", time: "15 min ago", type: "enrollment" },
    { name: "Amit Patel", action: "Fee reminder sent", time: "1 hour ago", type: "reminder" },
    { name: "Sneha Reddy", action: "Advanced payment", time: "2 hours ago", amount: "₹3,000", type: "payment" },
    { name: "Karan Singh", action: "Account updated", time: "3 hours ago", type: "update" },
  ];

  const batches = [
    { name: "Morning Batch", students: 35, capacity: 40, fee: "₹1,500" },
    { name: "Afternoon Batch", students: 28, capacity: 35, fee: "₹1,800" },
    { name: "Evening Batch", students: 35, capacity: 40, fee: "₹2,000" },
    { name: "Weekend Batch", students: 20, capacity: 30, fee: "₹2,500" },
  ];

  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-600">Welcome back! Here's what's happening with your library today.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-gray-100 rounded-lg p-1">
              {["daily", "weekly", "monthly"].map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-md text-sm font-medium capitalize transition-all ${
                    timeRange === range
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
            <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2">
              <Download size={18} />
              Export Report
            </button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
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

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Chart */}
       

        {/* Batches Overview */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-900">Batches Overview</h3>
              <p className="text-gray-600 text-sm">Current batch capacity</p>
            </div>
            <BookOpen size={24} className="text-blue-500" />
          </div>

          <div className="space-y-4">
            {batches.map((batch, index) => {
              const percentage = Math.round((batch.students / batch.capacity) * 100);
              return (
                <div key={index} className="border border-gray-100 rounded-xl p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-gray-900">{batch.name}</h4>
                      <p className="text-sm text-gray-600">{batch.students} / {batch.capacity} students</p>
                    </div>
                    <span className="font-bold text-gray-900">{batch.fee}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div 
                        className={`h-2 rounded-full ${
                          percentage > 80 ? "bg-gradient-to-r from-green-500 to-green-400" :
                          percentage > 60 ? "bg-gradient-to-r from-blue-500 to-blue-400" :
                          "bg-gradient-to-r from-yellow-500 to-yellow-400"
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="text-sm font-medium text-gray-700">{percentage}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      {/* <div className="mt-8 bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-bold text-gray-900">Recent Activity</h3>
            <p className="text-gray-600 text-sm">Latest updates from your library</p>
          </div>
          <Calendar size={24} className="text-gray-500" />
        </div>

        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  activity.type === "payment" ? "bg-green-50 text-green-600" :
                  activity.type === "enrollment" ? "bg-blue-50 text-blue-600" :
                  "bg-yellow-50 text-yellow-600"
                }`}>
                  {activity.type === "payment" ? <TrendingUp size={18} /> :
                   activity.type === "enrollment" ? <UserCheck size={18} /> :
                   <AlertCircle size={18} />}
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{activity.name}</h4>
                  <p className="text-sm text-gray-600">{activity.action} • {activity.time}</p>
                </div>
              </div>
              {activity.amount && (
                <span className="font-bold text-green-600">{activity.amount}</span>
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-gray-100">
          <button className="w-full py-3 border border-gray-200 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
            View All Activity
          </button>
        </div>
      </div> */}
    </DashboardLayout>
  );
}