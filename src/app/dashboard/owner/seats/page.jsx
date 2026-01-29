"use client";

import DashboardLayout from "@/components/DashboardLayout";
import SeatGrid from "@/components/SeatGrid";
import { CheckCircle, X } from "lucide-react";
import { useState } from "react";
import { useGetSeatQuery,useCreateSeatMutation } from "@/features/seats/seatApi";

export default function SeatPage() {
  const { data: seats = [] } = useGetSeatQuery();
  const [open, setOpen] = useState(false);
  const [seat, setSeats] = useState(0);
  const [createSeat] = useCreateSeatMutation()

console.log(seats.seats)
const realSeats = seats.seats||[]

  const handleAssign = (seat) => {
    alert(`Assign Seat ${seat.seatNumber}`);
  };


const handleSubmit = async(e)=>{
  e.preventDefault()
  const res = await createSeat({seat})
  setOpen(null)
  setSeats(null)
  console.log(res)
} 


  return (
         <DashboardLayout>
    <div>
      <div className="flex justify-between mb-2">
      <h1 className="text-2xl font-bold mb-4">Seat Management</h1>
      <button
          onClick={() => setOpen(true)}
         className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2"
        >
          + Add Seats
        </button>

      </div>
      <SeatGrid seats={realSeats} onAssign={handleAssign} />
    </div>

    {
      open&& <div className="fixed z-50 flex-col backdrop-blur-sm inset-0 flex min-h-screen min-w-screen justify-center items-center">
         <div className="space-y-5 bg-white p-5 border-2 rounded-2xl border-gray-500">
        <div className="flex justify-between ">
          <h2 className="text-xl font-bold">Add Seats </h2>
          
        </div>
        <form onSubmit={handleSubmit} action="" className="p-4 gap-1.5">
          
          <input onChange={(e)=>setSeats(e.target.value)} placeholder="Enter Seats" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none text-sm" type="number" />
            <div className="p-4 mt-4 border-t border-gray-100 flex-shrink-0">
                    <div className="flex flex-col sm:flex-row gap-2">
                      <button
                        type="button"
                        onClick={()=>setOpen(null)}
                        className="px-4  border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-all duration-200 flex-1 flex items-center justify-center gap-2"
                      
                      >
                        <X size={16} />
                        Cancel
                      </button>
                      <button
                        type="submit"
                        // onClick={handleSubmit}
                        // disabled={!amount || isLoading}
                        className="px-4  bg-gradient-to-r from-green-600 to-green-700 text-white font-medium rounded-lg hover:from-green-700 hover:to-green-800 transition-all duration-200 flex-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        
                          <>
                            <CheckCircle size={16} />
                            Add Seats
                          </>
                        
                      </button>
                    </div>
                  </div>
        </form>
        </div>
      </div>
    }
</DashboardLayout>
  );
}
