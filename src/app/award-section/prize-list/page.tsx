"use client";
import Link from "next/link";
import { ArrowLeft, Trophy, Medal, Crown } from "lucide-react";

export default function PrizeListPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/#award-section" className="inline-flex items-center gap-2 text-gray-600 mb-8 hover:text-blue-600">
          <ArrowLeft className="h-5 w-5" /> Back to Award Section
        </Link>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">All Prize List</h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Crown className="h-16 w-16 text-yellow-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800">1st Place</h3>
            <p className="text-3xl font-bold text-blue-600 my-2">₹5,00,00,000</p>
            <p className="text-gray-600">1 Kg Pure Gold Trophy</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Trophy className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800">2nd Place</h3>
            <p className="text-3xl font-bold text-blue-600 my-2">₹2,00,00,000</p>
            <p className="text-gray-600">500g Silver Trophy</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Medal className="h-16 w-16 text-amber-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800">3rd Place</h3>
            <p className="text-3xl font-bold text-blue-600 my-2">₹1,00,00,000</p>
            <p className="text-gray-600">250g Bronze Medal</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg text-center">
            <Trophy className="h-16 w-16 text-blue-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-800">Top 10</h3>
            <p className="text-3xl font-bold text-blue-600 my-2">₹10,00,000</p>
            <p className="text-gray-600">Cash Prize + Certificate</p>
          </div>
        </div>
      </div>
    </div>
  );
}