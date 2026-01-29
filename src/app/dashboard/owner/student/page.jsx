"use client";

import DashboardLayout from "@/components/DashboardLayout";
import StudentsTable from "@/components/StudentsTable";
import AddStudentModal from "@/components/AddStudentModal";
import { useGetStudentsQuery } from "@/features/student/studentApi";
import { useState } from "react";

export default function StudentsPage() {
  const { data: students = [], isLoading } = useGetStudentsQuery();
  const [open, setOpen] = useState(false);
  const sampleStudents = [
  {
    _id: "1",
    name: "Rahul Sharma",
    phone: "9876543210",
    shift: "Morning",
    fee: 500,
    // isFeeDue: true,
    joinDate: "2026-01-01",
    remainingDays: 3,
  },
  {
    _id: "2",
    name: "Anjali Verma",
    phone: "9123456780",
    shift: "Evening",
    fee: 700,
    isFeeDue: false,
    joinDate: "2025-01-01",
    remainingDays: 25,
  },
  {
    _id: "3",
    name: "Mohit Kumar",
    phone: "9988776655",
    shift: "Morning",
    fee: 600,
    isFeeDue: true,
    joinDate: "2025-01-01",
    remainingDays: 0,
  },
  {
    _id: "4",
    name: "Sneha Singh",
    phone: "9090909090",
    shift: "Evening",
    fee: 800,
    isFeeDue: false,
    joinDate: "2025-01-01",
    remainingDays: 18,
  },
];
console.log(students)
let allStudents = students ||[]

  return (
    <DashboardLayout>
      <div className="flex justify-between mb-4">
        
        <button
          onClick={() => setOpen(true)}
         className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all flex items-center gap-2"
        >
          + Add Student
        </button>
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <StudentsTable students={allStudents} />
      )}

      {open && <AddStudentModal onClose={() => setOpen(false)} />}
    </DashboardLayout>
  );
}
