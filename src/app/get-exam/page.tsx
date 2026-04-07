"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GetExamLogin() {
  const router = useRouter();
  const [emailPhone, setEmailPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!emailPhone) {
      setError("Please enter Email or Phone Number");
      return;
    }
    
    if (!password) {
      setError("Please enter Password");
      return;
    }
    
    if (password.length < 4) {
      setError("Password must be at least 4 characters");
      return;
    }
    
    localStorage.setItem("isExamLoggedIn", "true");
    localStorage.setItem("examUserEmailPhone", emailPhone);
    localStorage.setItem("examPassword", password);
    
    router.push("/exam-registration");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-16 max-w-md">
        <div className="mb-4">
          <button
            onClick={() => router.back()}
            className="text-gray-500 hover:text-gray-700 text-sm flex items-center gap-1"
          >
            ← Back
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Get Exam Access</h1>
            <p className="text-gray-500 text-sm mt-2">Login to continue</p>
          </div>

          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email / Phone Number</label>
              <input
                type="text"
                value={emailPhone}
                onChange={(e) => {
                  setEmailPhone(e.target.value);
                  setError("");
                }}
                placeholder="Enter Email or Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder-gray-400 text-gray-900 bg-white"
                style={{ color: '#1f2937', backgroundColor: '#ffffff' }}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                placeholder="Enter Password"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent placeholder-gray-400 text-gray-900 bg-white"
                style={{ color: '#1f2937', backgroundColor: '#ffffff' }}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-all mt-4"
            >
              Login
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-gray-500 text-sm">
              Don't have an account?{" "}
              <button
                onClick={() => router.push("/exam-registration")}
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Sign Up
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}