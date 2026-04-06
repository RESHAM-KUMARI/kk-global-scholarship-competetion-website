"use client";
import Link from "next/link";
import { ArrowLeft, Clock, Users, Trophy } from "lucide-react";

export default function CompetitionSystemPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/#award-section" className="inline-flex items-center gap-2 text-gray-600 mb-8 hover:text-blue-600">
          <ArrowLeft className="h-5 w-5" /> Back to Award Section
        </Link>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Competition System</h1>
        
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-8 w-8 text-blue-600" />
              <h3 className="text-2xl font-bold text-gray-800">Registration</h3>
            </div>
            <p className="text-gray-600">Register online. Fee: ₹999</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="h-8 w-8 text-green-600" />
              <h3 className="text-2xl font-bold text-gray-800">Exam Pattern</h3>
            </div>
            <p className="text-gray-600">100 Questions | 100 Marks | 100 Minutes</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <div className="flex items-center gap-3 mb-4">
              <Trophy className="h-8 w-8 text-yellow-600" />
              <h3 className="text-2xl font-bold text-gray-800">Selection Process</h3>
            </div>
            <p className="text-gray-600">State Level → Zonal Round → National Finals</p>
          </div>
        </div>
      </div>
    </div>
  );
}