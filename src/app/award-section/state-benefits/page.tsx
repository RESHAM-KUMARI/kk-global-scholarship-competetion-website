"use client";
import Link from "next/link";
import { ArrowLeft, Award, BookOpen, Briefcase } from "lucide-react";

export default function StateBenefitsPage() {
  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <Link href="/#award-section" className="inline-flex items-center gap-2 text-gray-600 mb-8 hover:text-blue-600">
          <ArrowLeft className="h-5 w-5" /> Back to Award Section
        </Link>
        
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">State Level Benefits</h1>
        
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <Award className="h-12 w-12 text-yellow-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">Cash Prize</h3>
            <p className="text-gray-600">Top 10 state winners: ₹1,00,000 each</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <BookOpen className="h-12 w-12 text-blue-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">Scholarship</h3>
            <p className="text-gray-600">₹50,000/year for 5 years</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <Briefcase className="h-12 w-12 text-green-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">Internship</h3>
            <p className="text-gray-600">Paid internship at government organizations</p>
          </div>
          
          <div className="bg-white rounded-2xl p-6 shadow-lg">
            <Award className="h-12 w-12 text-purple-600 mb-4" />
            <h3 className="text-xl font-bold text-gray-800">Certificate</h3>
            <p className="text-gray-600">Certificate from State Chief Minister</p>
          </div>
        </div>
      </div>
    </div>
  );
}