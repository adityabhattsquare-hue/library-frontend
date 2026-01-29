"use client";

import DashboardLayout from "@/components/DashboardLayout";
import FeeTable from "@/components/FeeTable";
import PayFeeModal from "@/components/PayFeeModal";
import { useGetFeesQuery } from "@/features/fee/feeApi";
import { useState } from "react";

export default function FeesPage() {
  const { data: fees = [], isLoading } = useGetFeesQuery();
  const [monthYear, setMonthYear] = useState("");
  const [status, setStatus] = useState("ALL");
  const [open, setOpen] = useState(false);

  const sampleFees = [
  {
    _id: "1",
    student: { name: "Rahul Sharma" },
    month: "2025-01",
    amount: 500,
    paidAt: "2025-01-05",
  },
  {
    _id: "2",
    student: { name: "Anjali Verma" },
    month: "2025-01",
    amount: 700,
    paidAt: "2025-01-06",
  },
];


  return (
    <DashboardLayout>
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Fee Management</h2>

        <button
          onClick={() => setOpen(true)}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Pay Fee
        </button>
      </div>

      {isLoading ? <p>Loading...</p> : <FeeTable fees={fees} />}

      {open && (
        <PayFeeModal
          studentId={"SAMPLE_ID"}
          onClose={() => setOpen(false)}
        />
      )}
    </DashboardLayout>
  );
}
