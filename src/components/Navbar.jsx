"use client";

import { useDispatch } from "react-redux";
import { logout } from "@/features/auth/authSlice";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogout = () => {
    dispatch(logout());
    router.replace("/auth/login");
  };

  return (
    <div className="h-14 bg-white border-b flex items-center justify-between px-6">
      <h1 className="font-semibold text-lg">Owner Dashboard</h1>

      <button
        onClick={handleLogout}
        className="text-sm bg-black text-white px-4 py-1 rounded"
      >
        Logout
      </button>
    </div>
  );
}
