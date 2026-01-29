"use client";

import { usePayFeeMutation } from "@/features/fee/feeApi";
import { useState } from "react";
import { IndianRupee, Calendar, CheckCircle, X, CreditCard, Wallet, AlertCircle, ChevronDown } from "lucide-react";

export default function PayFeeModal({ studentId, onClose, student }) {
  const [payFee, { isLoading }] = usePayFeeMutation();
  const [amount, setAmount] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [transactionId, setTransactionId] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7)); // YYYY-MM format
  const [showMonthDropdown, setShowMonthDropdown] = useState(false);

  const today = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });

  // Generate month options (last 6 months + next 3 months)
  const generateMonthOptions = () => {
    const options = [];
    const currentDate = new Date();
    
    // Last 6 months
    for (let i = 6; i >= 1; i--) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - i, 1);
      options.push({
        value: date.toISOString().slice(0, 7),
        label: date.toLocaleString('default', { month: 'long', year: 'numeric' })
      });
    }
    
    // Current month
    options.push({
      value: currentDate.toISOString().slice(0, 7),
      label: currentDate.toLocaleString('default', { month: 'long', year: 'numeric' }),
      isCurrent: true
    });
    
    // Next 3 months
    for (let i = 1; i <= 3; i++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth() + i, 1);
      options.push({
        value: date.toISOString().slice(0, 7),
        label: date.toLocaleString('default', { month: 'long', year: 'numeric' })
      });
    }
    
    return options;
  };

  const monthOptions = generateMonthOptions();
  const selectedMonthLabel = monthOptions.find(m => m.value === selectedMonth)?.label || "";

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await payFee({
      studentId,
      amount: parseFloat(amount),
      month: selectedMonth,
      paymentMethod,
      transactionId: transactionId || undefined,
    });
    console.log(result)
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
      <div 
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Fixed Header */}
        <div className="p-6 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                <Wallet size={24} className="text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">Process Payment</h2>
                <p className="text-sm text-gray-600">Record fee payment</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          {/* Student Info - Compact */}
          {student && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  {student.name?.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-gray-900 truncate">{student.name}</p>
                  <p className="text-sm text-gray-600 truncate">{student.phone}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
       <div className="flex-1 overflow-y-auto relative">
  <form onSubmit={handleSubmit} className="p-6">
    <div className="space-y-5">
      {/* Month Selection */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Month <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMonthDropdown(!showMonthDropdown)}
            className="w-full flex items-center justify-between p-3 border border-gray-300 rounded-lg hover:border-gray-400 transition-colors bg-white"
          >
            <div className="flex items-center gap-2">
              <Calendar size={16} className="text-gray-500" />
              <span className="text-gray-900 font-medium">{selectedMonthLabel}</span>
            </div>
            <ChevronDown size={16} className={`text-gray-500 transition-transform ${showMonthDropdown ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </div>

      {/* Month Dropdown - Positioned outside the scroll container */}
      {showMonthDropdown && (
        <div className="absolute top-0 left-0 right-0 z-50 bg-white border border-gray-300 rounded-lg shadow-lg mt-2 mx-6 max-h-60 overflow-y-auto">
          {monthOptions.map((month) => (
            <button
              key={month.value}
              type="button"
              onClick={() => {
                setSelectedMonth(month.value);
                setShowMonthDropdown(false);
              }}
              className={`w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center justify-between ${
                month.value === selectedMonth ? 'bg-green-50 text-green-700' : 'text-gray-700'
              }`}
            >
              <span>{month.label}</span>
              {month.isCurrent && (
                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded">Current</span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Amount */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Amount <span className="text-red-500">*</span>
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <IndianRupee size={18} className="text-gray-500" />
          </div>
          <input
            type="number"
            placeholder="Enter amount"
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-200 outline-none"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {[1500, 2000, 2500, 3000].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setAmount(amt.toString())}
              className="px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded hover:bg-gray-200 transition-colors"
            >
              ₹{amt.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
      </div>

      {/* Payment Method */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Payment Method
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => setPaymentMethod("CASH")}
            className={`p-3 border rounded-lg transition-all ${paymentMethod === "CASH" ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-gray-400'}`}
          >
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${paymentMethod === "CASH" ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'}`}>
                <Wallet size={16} />
              </div>
              <span className={`text-sm font-medium ${paymentMethod === "CASH" ? 'text-green-700' : 'text-gray-700'}`}>Cash</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod("online")}
            className={`p-3 border rounded-lg transition-all ${paymentMethod === "online" ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'}`}
          >
            <div className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${paymentMethod === "online" ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'}`}>
                <CreditCard size={16} />
              </div>
              <span className={`text-sm font-medium ${paymentMethod === "online" ? 'text-blue-700' : 'text-gray-700'}`}>Online</span>
            </div>
          </button>
        </div>
      </div>

      {/* Transaction ID (for online payments) */}
      {paymentMethod === "online" && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Transaction ID (Optional)
          </label>
          <input
            type="text"
            placeholder="TXN123456789"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none text-sm"
            value={transactionId}
            onChange={(e) => setTransactionId(e.target.value)}
          />
        </div>
      )}

      {/* Summary - Compact */}
      <div className="bg-gray-50 p-3 rounded-lg border border-gray-200">
        <div className="space-y-1.5 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Payment Date</span>
            <span className="font-medium">{today}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">For Month</span>
            <span className="font-medium">{selectedMonthLabel}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Amount</span>
            <span className="font-bold text-gray-900">₹{amount ? parseFloat(amount).toLocaleString('en-IN') : "0"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Method</span>
            <span className="font-medium capitalize">{paymentMethod}</span>
          </div>
        </div>
      </div>

      {/* Warning */}
      {amount && parseFloat(amount) === 0 && (
        <div className="flex items-start gap-2 p-2 bg-yellow-50 border border-yellow-200 rounded-lg">
          <AlertCircle size={14} className="text-yellow-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-yellow-700">
            Amount is set to zero. Are you sure?
          </p>
        </div>
      )}
    </div>
  </form>
</div>

        {/* Fixed Footer with Actions */}
        <div className="p-4 border-t border-gray-100 bg-white flex-shrink-0">
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-all duration-200 flex-1 flex items-center justify-center gap-2"
              disabled={isLoading}
            >
              <X size={16} />
              Cancel
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={!amount || isLoading}
              className="px-4 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white font-medium rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : (
                <>
                  <CheckCircle size={16} />
                  Pay for {selectedMonth.split('-')[1]}/{selectedMonth.split('-')[0]}
                </>
              )}
            </button>
          </div>
        </div>

        {/* Receipt Notice - Compact */}
        <div className="px-4 py-3 border-t border-gray-100 bg-green-50/50">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
              <CheckCircle size={12} className="text-green-600" />
            </div>
            <p className="text-xs text-green-700">
              Receipt will be generated for {selectedMonthLabel}
            </p>
          </div>
        </div>
      </div>

      {/* Close dropdown when clicking outside */}
      {showMonthDropdown && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowMonthDropdown(false)}
        />
      )}
    </div>
  );
}