"use client";

import { useState } from "react";
import { useCreateLibraryMutation } from "@/features/library/libraryApi";
import { toast } from "react-toastify";
import { BuildingLibraryIcon, ClockIcon, CurrencyRupeeIcon, MapPinIcon, UsersIcon } from "@heroicons/react/24/outline";
import { useDispatch } from "react-redux";
import { setLibrary } from "@/features/library/librarySlice";

export default function CreateLibraryPage() {
    const dispatch = useDispatch()
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    totalseats: "",
  });

  const [createLibrary, { isLoading }] = useCreateLibraryMutation();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res=await createLibrary(formData).unwrap();
      console.log(res)
    //   dispatch(setLibrary(res))
      toast.success("Library created successfully");
      // Reset form
      setFormData({
        name: "",
        address: "",
        totalseats: "",
      });
      router.push('/auth/login')
    } catch (err) {
      toast.error(err?.data?.message || "Failed to create library");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <BuildingLibraryIcon className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Create New Library</h1>
          <p className="text-gray-600">Fill in the details to add a new library to the system</p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
          {/* Card Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 px-8 py-4">
            <h2 className="text-xl font-semibold text-white flex items-center gap-2">
              <BuildingLibraryIcon className="w-6 h-6" />
              Library Information
            </h2>
            <p className="text-blue-100 text-sm mt-1">Enter all required details below</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-8 space-y-3">
            {/* Library Name */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-800 flex items-center gap-2">
                <BuildingLibraryIcon className="w-5 h-5 text-blue-600" />
                Library Name
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-400"
                placeholder="Enter library name (e.g., ABC Study Library)"
              />
            </div>

            {/* Address */}
            <div className="space-y-1">
              <label className="block text-sm font-semibold text-gray-800 flex items-center gap-2">
                <MapPinIcon className="w-5 h-5 text-blue-600" />
                Address
                <span className="text-red-500">*</span>
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                required
                rows="3"
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-400 resize-none"
                placeholder="Enter full address including city, state, and PIN code"
              />
            </div>

            {/* Capacity & Pricing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-800 flex items-center gap-2">
                  <UsersIcon className="w-5 h-5 text-blue-600" />
                  Total Seats
                  <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="number"
                    name="totalseats"
                    value={formData.totalseats}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-gray-400 pl-12"
                    placeholder="Enter number of seats"
                  />
                  <div className="absolute left-4 top-3.5 text-gray-400">
                    <UsersIcon className="w-5 h-5" />
                  </div>
                </div>
              </div>

              
            </div>

            {/* Operating Hours */}
            

            {/* Summary Preview */}
           

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 border-t border-gray-100">
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold py-3.5 px-6 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Creating Library...
                  </>
                ) : (
                  <>
                    <BuildingLibraryIcon className="w-5 h-5" />
                    Create Library
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => setFormData({
                  name: "",
                  address: "",
                  totalSeats: "",
                  openTime: "",
                  closeTime: "",
                  monthlyFee: "",
                })}
                className="px-6 py-3.5 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
              >
                Clear Form
              </button>
            </div>
          </form>
        </div>

        {/* Help Text */}
        <div className="mt-8 text-center text-sm text-gray-500">
          <p>All fields marked with <span className="text-red-500">*</span> are required</p>
          <p className="mt-1">The library will be immediately available in the system after creation</p>
        </div>
      </div>
    </div>
  );
}