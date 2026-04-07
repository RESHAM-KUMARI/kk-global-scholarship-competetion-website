"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function GetExamLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email && !phone) {
      alert("Please enter either Email or Phone Number");
      return;
    }
    
    localStorage.setItem("isExamLoggedIn", "true");
    localStorage.setItem("examUserEmail", email);
    localStorage.setItem("examUserPhone", phone);
    
    router.push("/get-exam");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-16 max-w-md">
        {/* Back Button - Top */}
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
            <h1 className="text-3xl font-bold text-gray-800">User Login</h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Email"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                style={{ color: '#1f2937' }}
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Enter Phone Number"
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                style={{ color: '#1f2937' }}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 rounded-lg transition-all mt-4"
            >
              Check User
            </button>
          </form>

          <div className="mt-4 text-center">
            <button
              onClick={() => router.push("/get-exam-login")}
              className="text-emerald-600 hover:text-emerald-700 text-sm font-medium"
            >
              User Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}