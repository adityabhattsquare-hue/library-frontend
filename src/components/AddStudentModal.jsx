"use client";

import { useState } from "react";
import { 
  UserPlus, 
  X, 
  User, 
  Phone, 
  Clock, 
  ChevronDown, 
  IndianRupee, 
  Calendar, 
  FileText, 
  Mail 
} from "lucide-react";
import { useAddStudentMutation } from "@/features/student/studentApi";
import { useGetSeatQuery } from "@/features/seats/seatApi";

export default function AddStudentModal({ onClose }) {
  const [addStudent] = useAddStudentMutation();
  const { data: seats = [] } = useGetSeatQuery();
  const [availableSeats, setAvailableSeats] = useState([])
  
  // console.log(seats.seats)
  const realSeats = seats.seats||[]
  const [form, setForm] = useState({
    name: "",
    phone: "",
    shift: "",
    seat:"",
    email:"",
    feeAmount: "",
    joiningDate: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await addStudent(form);
    console.log(res)
    onClose();
  };

  const handleSeat = (e) => {
  const shift = e.target.value; // "morning" | "evening"

  setForm({ ...form, shift });

  const seats = realSeats.filter((seat) => {
    if (shift === "morning") return !seat.morning.isOccupied&&!seat.fullday.isOccupied;
    if (shift === "evening") return !seat.evening.isOccupied&&!seat.fullday.isOccupied;
    if (shift === "fullday") return !seat.fullday.isOccupied&&!seat.morning.isOccupied&&!seat.evening.isOccupied;
    return false;
  });

  setAvailableSeats(seats);
};
  

  return (
    <div className="fixed inset-0  bg-opacity-0  flex items-center justify-center p-4 z-50 backdrop-blur-sm">
  <div 
    className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden flex flex-col transform transition-all duration-300 scale-95 animate-scale-in"
    onClick={(e) => e.stopPropagation()}
  >
    {/* Header - Fixed */}
    <div className="p-6 border-b border-gray-100 flex-shrink-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
            <UserPlus size={24} className="text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Add New Student</h2>
            <p className="text-sm text-gray-600">Register a new student to your library</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <X size={20} className="text-gray-500" />
        </button>
      </div>
    </div>

    {/* Scrollable Form Content */}
    <div className="overflow-y-auto flex-1">
      <form onSubmit={handleSubmit} className="p-6">
        <div className="space-y-5">
          {/* Student Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Student Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User size={18} className="text-gray-400" />
              </div>
              <input
                placeholder="Enter full name"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Phone size={18} className="text-gray-400" />
              </div>
              <input
                placeholder="+91 98765 43210"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Two-column Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Shift Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Batch
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock size={18} className="text-gray-400" />
                </div>
                <select
                  className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none appearance-none bg-white"
                  onChange={handleSeat}
                  defaultValue=""
                >
                  <option value="" disabled>Choose a batch</option>
                  <option value="morning">🌅 Morning </option>
                  <option value="evening">🌙 Evening </option>
                  <option value="fullday">🗓️ Fullday </option>
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <ChevronDown size={18} className="text-gray-400" />
                </div>
              </div>
            </div>


          {/* Selct seat  */}

          <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Seat
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock size={18} className="text-gray-400" />
                </div>
                <select
                  className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none appearance-none bg-white"
                  onChange={(e) => setForm({ ...form, seat: e.target.value })}
                  defaultValue=""
                >
                  <option value="" disabled>Choose a Seat</option>
                  {
                    availableSeats.map((item)=>{
                      return <option value={item.seatNumber}>{item.seatNumber}</option>
                    })
                  }
                  
                </select>
                <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <ChevronDown size={18} className="text-gray-400" />
                </div>
              </div>
            </div>
            {/* Monthly Fee */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Monthly Fee <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <IndianRupee size={18} className="text-gray-400" />
                </div>
                <input
                  type="number"
                  placeholder="1500"
                  className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                  onChange={(e) => setForm({ ...form, feeAmount: e.target.value })}
                  required
                />
              </div>
            </div>
          </div>

          {/* Join Date */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Join Date <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Calendar size={18} className="text-gray-400" />
              </div>
              <input
                type="date"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                onChange={(e) => setForm({ ...form, joiningDate: e.target.value })}
                required
              />
            </div>
          </div>

          {/* Optional: Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address (Optional)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail size={18} className="text-gray-400" />
              </div>
              <input
                type="email"
                placeholder="student@example.com"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
          </div>

          {/* Additional Information (Optional) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Additional Information (Optional)
            </label>
            <div className="relative">
              <div className="absolute left-0 top-3 pl-3 pointer-events-none">
                <FileText size={18} className="text-gray-400" />
              </div>
              <textarea
                placeholder="Any additional notes about the student..."
                rows="3"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none resize-none"
                onChange={(e) => setForm({ ...form, notes: e.target.value })}
              />
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="pt-8">
          <div className="flex items-center justify-center">
            <div className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white text-sm font-bold">
                1
              </div>
              <div className="w-16 h-1 bg-gradient-to-r from-blue-600 to-blue-300"></div>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-bold">
                2
              </div>
              <div className="w-16 h-1 bg-gray-200"></div>
              <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-sm font-bold">
                3
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>

    {/* Fixed Footer with Actions */}
    <div className="p-6 border-t border-gray-100 bg-white flex-shrink-0">
      <div className="flex justify-end gap-3">
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-all duration-200 flex items-center gap-2"
        >
          <X size={18} />
          Cancel
        </button>
        <button
          type="submit"
          onClick={handleSubmit}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg flex items-center gap-2"
        >
          <UserPlus size={18} />
          Add Student
        </button>
      </div>
    </div>
  </div>

  {/* Animation styles */}
  <style jsx>{`
    @keyframes scaleIn {
      from {
        transform: scale(0.95);
        opacity: 0;
      }
      to {
        transform: scale(1);
        opacity: 1;
      }
    }
    .animate-scale-in {
      animation: scaleIn 0.3s ease-out forwards;
    }
    
    /* Custom scrollbar */
    .overflow-y-auto::-webkit-scrollbar {
      width: 6px;
    }
    
    .overflow-y-auto::-webkit-scrollbar-track {
      background: #f1f1f1;
      border-radius: 10px;
    }
    
    .overflow-y-auto::-webkit-scrollbar-thumb {
      background: #888;
      border-radius: 10px;
    }
    
    .overflow-y-auto::-webkit-scrollbar-thumb:hover {
      background: #555;
    }
  `}</style>
</div>
  );
}
