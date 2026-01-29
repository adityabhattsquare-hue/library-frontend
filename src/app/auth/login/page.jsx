"use client";

import { useLoginMutation } from "@/features/auth/authApi";
import { useDispatch } from "react-redux";
import { setCredentials } from "@/features/auth/authSlice";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Cookies from "js-cookie";
import { setLibrary } from "@/features/library/librarySlice";

export default function LoginPage() {
  const [login] = useLoginMutation();
  const dispatch = useDispatch();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await login(form).unwrap();
    Cookies.set("token", res.token, { expires: 1 });
    dispatch(setCredentials(res));
    // dispatch(setLibrary(res.library))/
    router.push("/dashboard/owner");
  };

  return (
   <div className="h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 p-4">
  <div className="w-full max-w-4xl flex flex-col md:flex-row rounded-xl overflow-hidden shadow-xl">
    {/* Left side - Brand/Info Section */}
    <div className="md:w-2/5 bg-gradient-to-br from-blue-600 to-blue-800 p-10 text-white flex flex-col justify-center">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-blue-100 opacity-90">
          Sign in to access your account and continue your journey with us.
        </p>
      </div>
      
      <div className="mt-6">
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-3">
            <span className="text-sm font-bold">1</span>
          </div>
          <p className="text-blue-100">Secure & encrypted login</p>
        </div>
        <div className="flex items-center mb-4">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-3">
            <span className="text-sm font-bold">2</span>
          </div>
          <p className="text-blue-100">Access to all features</p>
        </div>
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center mr-3">
            <span className="text-sm font-bold">3</span>
          </div>
          <p className="text-blue-100">24/7 customer support</p>
        </div>
      </div>
    </div>

    {/* Right side - Login Form */}
    <div className="md:w-3/5 bg-white p-10">
      <div className="max-w-md mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Sign In to Account</h2>
          <p className="text-gray-600">Enter your credentials to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <a href="#" className="text-sm text-blue-600 hover:text-blue-800 transition duration-200">
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full pl-10 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-200 outline-none"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>
          </div>

          

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 shadow-md hover:shadow-lg"
          >
            Sign In
          </button>

          

          

          {/* Sign Up Section */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <p className="text-gray-600">
              Don't have an account?{" "}
              <a 
                href="#" 
                className="font-medium text-blue-600 hover:text-blue-800 transition duration-200 inline-flex items-center"
              >
                Sign up now
                <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </a>
            </p>
            
          </div>
        </form>
      </div>
    </div>
  </div>
</div>
  );
}
