"use client";

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      <Card title="Total Students" value={stats.totalStudents} />
      <Card title="Paid Students" value={stats.paidStudents} />
      <Card title="Due Students" value={stats.dueStudents} danger />
      <Card title="Monthly Revenue" value={`₹${stats.monthlyRevenue}`} />
    </div>
  );
}

function Card({ title, value, danger }) {
  return (
    <div
      className={`p-4 rounded shadow bg-white ${
        danger ? "border-l-4 border-red-500" : ""
      }`}
    >
      <p className="text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}
