"use client";

import { CheckCircle, AlertCircle, Calendar, IndianRupee, User, ExternalLink, Download, MoreVertical } from "lucide-react";
import { useState } from "react";
import PayFeeModal from "./PayFeeModal";
import { useGetFeeDashboardQuery } from "@/features/fee/feeApi";

export default function FeeTable({ fees }) {
  const [selectedFee, setSelectedFee] = useState(null);
   const [monthYear, setMonthYear] = useState("");
  const [status, setStatus] = useState("PAID");

  const { data, isLoading, error } = useGetFeeDashboardQuery(
    { monthYear, status },
    { skip: !monthYear } // don't call API until month selected
  );

  if (isLoading) return <p>Loading fees...</p>;
  if (error) return <p>Error loading fees</p>;

console.log(data)
if(data?.students){
  fees = data?.students ;
  console.log(fees)
}
   

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Fee Transactions</h2>
            <p className="text-gray-600 text-sm mt-1">
              Total {fees.length} payments • ₹{fees.reduce((sum, fee) => sum + fee.amount, 0).toLocaleString('en-IN')} collected
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Search payments..."
                className="pl-4 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64"
              />
            </div>
           <input
          type="month"
          value={monthYear}
          onChange={(e) => setMonthYear(e.target.value)}
          className="border p-2 rounded"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border p-2 rounded"
        >
          
          <option value="PAID">Paid</option>
          <option value="DUE">Due</option>
        </select>


            <button className="px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all flex items-center gap-2">
              <Download size={18} />
              Export
            </button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Student</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2">
                  <Calendar size={16} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Month</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2">
                  <IndianRupee size={16} className="text-gray-500" />
                  <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Amount</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</span>
                </div>
              </th>
              <th className="py-4 px-6 text-left">
                <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Payment Date</span>
              </th>
              <th className="py-4 px-6 text-left">
                <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</span>
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100">
            {fees.map((f) => (
              <tr 
                key={f._id} 
                className="hover:bg-gray-50 transition-colors group"
              >
                {/* Student */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center">
                      <span className="font-bold text-blue-600 text-sm">
                        {f.student?.name?.charAt(0).toUpperCase() || "S"}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{f?.name || "Unknown Student"}</p>
                      <p className="text-xs text-gray-500">{f?.phone || "No phone"}</p>
                    </div>
                  </div>
                </td>

                {/* Month */}
                <td className="py-4 px-6">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">{f.month}</span>
                    <span className="text-xs text-gray-500">
                      {new Date(f.paidAt).getFullYear()}
                    </span>
                  </div>
                </td>

                {/* Amount */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    
                    <span className="font-bold text-gray-900 text-lg">₹{f.feeAmount.toLocaleString('en-IN')}</span>
                  </div>
                </td>

                {/* Status */}
                <td className="py-4 px-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50 text-green-700 border border-green-100">
                    <CheckCircle size={14} className="text-green-600" />
                    <span className="text-sm font-medium">Due  </span>
                  </div>
                  {f.latePayment && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-yellow-50 text-yellow-700 border border-yellow-100 text-xs">
                      <AlertCircle size={12} />
                      Late Fee
                    </div>
                  )}
                </td>

                {/* Paid On */}
                <td className="py-4 px-6">
                  <div className="flex flex-col">
                    <span className="font-medium text-gray-900">
                      {new Date(f.paidAt).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric'
                      })}   
                    </span>
                    <span className="text-xs text-gray-500">
                      {new Date(f.paidAt).toLocaleTimeString('en-IN', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>
                </td>

                {/* Actions */}
                <td className="py-4 px-6">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setSelectedFee(f)}
                      className="px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all flex items-center gap-2 shadow-sm hover:shadow"
                    >
                      <CheckCircle size={16} />
                      Pay Fee
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors group/more">
                      <MoreVertical size={18} className="text-gray-500 group-hover/more:text-gray-700" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="text-sm text-gray-600">
          Showing <span className="font-medium">{fees.length}</span> of <span className="font-medium">{fees.length}</span> payments
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-sm">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-gray-600">Paid</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
              <span className="text-gray-600">Pending</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span className="text-gray-600">Overdue</span>
            </div>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {fees.length === 0 && (
        <div className="py-16 text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <IndianRupee className="text-gray-400" size={24} />
          </div>
          <h4 className="text-lg font-medium text-gray-900 mb-2">No fee records found</h4>
          <p className="text-gray-600 mb-6">When students make payments, they'll appear here</p>
          <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all inline-flex items-center gap-2">
            <ExternalLink size={18} />
            View All Students
          </button>
        </div>
      )}

      {/* Payment Modal (Example) */}
      {selectedFee && (
       <PayFeeModal studentId={selectedFee._id} onClose={()=>setSelectedFee(null)} />
      )}
    </div>
  );
}