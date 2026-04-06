"use client";
import { HelpCircle, List, Users, Award } from "lucide-react";
import Link from "next/link";

export default function AwardSection() {
  return (
    <div id="award-section" className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">
            SCHOLARSHIP NATIONAL CUP
          </h1>
          <p className="text-xl text-gray-600">Recognition by Govt. of India</p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="space-y-4">
            <Link href="/award-section/demo-question" className="block">
              <div className="bg-gray-100 rounded-2xl p-6 hover:bg-gray-200 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-100 p-3 rounded-full">
                    <HelpCircle className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Demo Question</h3>
                    <p className="text-gray-600">Try sample questions before the real test</p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/award-section/prize-list" className="block">
              <div className="bg-gray-100 rounded-2xl p-6 hover:bg-gray-200 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <List className="h-8 w-8 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">All Prize List</h3>
                    <p className="text-gray-600">Complete prize details for all winners</p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/award-section/competition-system" className="block">
              <div className="bg-gray-100 rounded-2xl p-6 hover:bg-gray-200 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-full">
                    <Users className="h-8 w-8 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Competition System</h3>
                    <p className="text-gray-600">How the competition works</p>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/award-section/state-benefits" className="block">
              <div className="bg-gray-100 rounded-2xl p-6 hover:bg-gray-200 transition-all duration-300 cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-full">
                    <Award className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">State Level Benefits</h3>
                    <p className="text-gray-600">Benefits for state level candidates</p>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}