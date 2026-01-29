"use client";

import { Trash2, Edit,Search, 
  UserPlus, 
IndianRupee ,
  Phone, 
  AlertCircle, 
  Eye, 
  ChevronLeft, 
  ChevronRight,
  Users  } from "lucide-react";
import { useDeleteStudentMutation } from "@/features/student/studentApi";
import { calcRemainingDays } from "@/utils/calcRemainingDays";


export default function StudentsTable({ students }) {
  const [deleteStudent] = useDeleteStudentMutation();

  return (
  <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
  {/* Table Header with Search and Actions */}
  <div className="p-6 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div>
      <h3 className="text-xl font-bold text-gray-900">Students Management</h3>
      <p className="text-gray-600 text-sm mt-1">Total {students.length} students registered</p>
    </div>
    <div className="flex items-center gap-3">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search students..."
          className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none w-64"
        />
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
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Student</span>
              {/* <ChevronUpDown size={14} className="text-gray-400" /> */}
            </div>
          </th>
          <th className="py-4 px-6 text-left">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Contact</span>
            </div>
          </th>
          <th className="py-4 px-6 text-left">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Batch</span>
              {/* <ChevronUpDown size={14} className="text-gray-400" /> */}
            </div>
          </th>
          <th className="py-4 px-6 text-left">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Fee</span>
            </div>
          </th>
          <th className="py-4 px-6 text-left">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Status</span>
            </div>
          </th>
          <th className="py-4 px-6 text-left">
            <span className="text-sm font-semibold text-gray-700 uppercase tracking-wider">Actions</span>
          </th>
        </tr>
      </thead>

      <tbody className="divide-y divide-gray-100">
        {students.map((s) => (
          <tr 
            key={s._id} 
            className="hover:bg-gray-50 transition-colors group"
          >
            {/* Name Column */}
            <td className="py-4 px-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center">
                  <span className="font-bold text-blue-600 text-sm">
                    {s.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium text-gray-900">{s.name}</p>
                  <p className="text-xs text-gray-500">{s.email || "No email"}</p>
                </div>
              </div>
            </td>

            {/* Phone Column */}
            <td className="py-4 px-6">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gray-400" />
                <span className="text-gray-700">{s.phone}</span>
              </div>
            </td>

            {/* Shift/Batch Column */}
            <td className="py-4 px-6">
              <div className="flex flex-col">
                <span className="font-medium text-gray-900">{s.shift}</span>
                <span className="text-xs text-gray-500">
                  {s.shift === "Morning" ? "6 AM - 10 AM" :
                   s.shift === "Afternoon" ? "12 PM - 4 PM" :
                   s.shift === "Evening" ? "4 PM - 8 PM" : "8 AM - 1 PM"}
                </span>
              </div>
            </td>

            {/* Fee Column */}
            <td className="py-4 px-6">
              <div className="flex items-center gap-2">
                   
                <span className="font-bold text-gray-900">₹{s.feeAmount}</span>
                <span className="text-xs text-gray-500">/month</span>
              </div>
            </td>

            {/* Status Column */}
            {/* <td className="py-4 px-6">
              <div className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full ${
                s.isFeeDue 
                  ? 'bg-red-50 text-red-700 border border-red-100' 
                  : 'bg-green-50 text-green-700 border border-green-100'
              }`}>
                <div className={`w-2 h-2 rounded-full ${s.isFeeDue ? 'bg-red-500' : 'bg-green-500'}`}></div>
                <span className="text-sm font-medium">
                  {s.isFeeDue ? 'Payment Due' : 'Paid'}
                </span>
                {s.isFeeDue && (
                  <AlertCircle size={14} className="text-red-500" />
                )}
              </div>
            </td> */}
            <td className="p-2">
  {(() => {
    const days = calcRemainingDays(s.lastPaidDate || s.joiningDate);

    if (days === 0) {
      return (
        <span className="px-2 py-1 rounded text-xs bg-red-100 text-red-700">
          DUE
        </span>
      );
    }

    if (days <= 5) {
      return (
        <span className="text-yellow-500 font-bold">
          {days} days left
        </span>
      );
    }

    return (
      <span className="text-green-600 font-bold">
        {days} days left
      </span>
    );
  })()}
</td>

            {/* Actions Column */}
            <td className="py-4 px-6">
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                  className="p-2 hover:bg-blue-50 rounded-lg transition-colors group/edit"
                  title="Edit Student"
                >
                  <Edit size={18} className="text-blue-600 group-hover/edit:text-blue-700" />
                </button>
                <button 
                  onClick={() => deleteStudent(s._id)}
                  className="p-2 hover:bg-red-50 rounded-lg transition-colors group/delete"
                  title="Delete Student"
                >
                  <Trash2 size={18} className="text-red-500 group-hover/delete:text-red-700" />
                </button>
                <button 
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors group/view"
                  title="View Details"
                >
                  <Eye size={18} className="text-gray-600 group-hover/view:text-gray-800" />
                </button>
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Table Footer */}
  <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
    <div className="text-sm text-gray-600">
      Showing <span className="font-medium">{students.length}</span> of <span className="font-medium">{students.length}</span> students
    </div>
    <div className="flex items-center gap-2">
      <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
        <ChevronLeft size={16} />
        Previous
      </button>
      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          className={`w-10 h-10 rounded-lg transition-colors ${
            num === 1
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          {num}
        </button>
      ))}
      <button className="px-3 py-1.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors flex items-center gap-2">
        Next
        <ChevronRight size={16} />
      </button>
    </div>
  </div>

  {/* Empty State */}
  {students.length === 0 && (
    <div className="py-16 text-center">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Users className="text-gray-400" size={24} />
      </div>
      <h4 className="text-lg font-medium text-gray-900 mb-2">No students found</h4>
      <p className="text-gray-600 mb-6">Add your first student to get started</p>
      <button className="px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all inline-flex items-center gap-2">
        <UserPlus size={18} />
        Add New Student
      </button>
    </div>
  )}
</div>
  );
}
