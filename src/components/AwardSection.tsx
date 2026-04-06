"use client";
import { useState } from "react";
import { Trophy, Target, Users, FileText, Medal, Crown, Gift, CheckCircle } from "lucide-react";

export default function ScholarshipNationalCup() {
  const [activeTab, setActiveTab] = useState("prize");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-800 to-indigo-800 text-white py-12">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1 mb-4">
            <CheckCircle className="h-4 w-4" />
            <span className="text-sm">Recognition by Govt. of India</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-2">SCHOLARSHIP NATIONAL CUP</h1>
          <p className="text-blue-100">India's Premier Scholarship Competition</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="max-w-5xl mx-auto px-4 -mt-5">
        <div className="flex flex-wrap justify-center gap-2">
          {[
            { id: "demo", label: "Demo Question", icon: FileText },
            { id: "prize", label: "All Prize List", icon: Trophy },
            { id: "system", label: "Competition System", icon: Target },
            { id: "benefits", label: "State Level Candidates Benefits", icon: Users },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Demo Question */}
        {activeTab === "demo" && (
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">📝 Sample Demo Question</h2>
            <div className="bg-gray-50 rounded-lg p-5">
              <p className="font-medium text-gray-800 mb-3">Question:</p>
              <p className="text-gray-700 mb-5">If the sum of three consecutive odd numbers is 57, what is the smallest number?</p>
              <div className="space-y-2 mb-4">
                <div className="p-2 bg-white rounded border">A) 15</div>
                <div className="p-2 bg-white rounded border">B) 17</div>
                <div className="p-2 bg-white rounded border">C) 19</div>
                <div className="p-2 bg-white rounded border">D) 21</div>
              </div>
              <div className="text-green-600 text-sm">✓ Correct Answer: B) 17</div>
            </div>
            <p className="text-sm text-gray-500 mt-4 text-center">More sample questions available after registration</p>
          </div>
        )}

        {/* All Prize List */}
        {activeTab === "prize" && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="flex items-center gap-2 mb-4">
                <Crown className="h-6 w-6 text-yellow-500" />
                <h2 className="text-xl font-bold text-gray-800">Grand Prize</h2>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Cash Award</span>
                  <span className="font-bold text-amber-600">₹5,00,00,000</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-gray-600">Gold Trophy</span>
                  <span className="font-bold text-amber-600">1 Kg Pure Gold</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-gray-600">Recognition</span>
                  <span className="text-green-600">By Govt. of India</span>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl shadow-md p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Medal className="h-5 w-5 text-blue-600" />
                  <h3 className="font-bold">Top 10 Winners</h3>
                </div>
                <p className="text-2xl font-bold text-blue-600">₹50 Lakhs</p>
                <p className="text-sm text-gray-500">Each + Silver Trophy</p>
              </div>
              <div className="bg-white rounded-xl shadow-md p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Medal className="h-5 w-5 text-purple-600" />
                  <h3 className="font-bold">Top 100 Winners</h3>
                </div>
                <p className="text-2xl font-bold text-purple-600">₹10 Lakhs</p>
                <p className="text-sm text-gray-500">Each + Tablet</p>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 text-center">
              <Gift className="h-5 w-5 text-blue-600 inline mr-2" />
              <span className="text-gray-700">All participants get E-certificate</span>
            </div>
          </div>
        )}

        {/* Competition System */}
        {activeTab === "system" && (
          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="bg-blue-600 px-6 py-3">
              <h2 className="text-white font-bold">Competition Structure</h2>
            </div>
            <div className="p-6 space-y-5">
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <p className="font-bold">Level 1</p>
                  <p className="text-sm text-gray-500">Preliminary Round</p>
                </div>
                <span className="text-sm bg-gray-100 px-3 py-1 rounded">Online</span>
              </div>
              <div className="flex justify-between items-center pb-3 border-b">
                <div>
                  <p className="font-bold">Level 2</p>
                  <p className="text-sm text-gray-500">Zonal Semi-Finals</p>
                </div>
                <span className="text-sm bg-gray-100 px-3 py-1 rounded">Online/Offline</span>
              </div>
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-bold">Level 3</p>
                  <p className="text-sm text-gray-500">National Finals</p>
                </div>
                <span className="text-sm bg-gray-100 px-3 py-1 rounded">Offline - Delhi</span>
              </div>
            </div>
            <div className="bg-gray-50 px-6 py-4">
              <p className="text-sm"><strong>Exam Pattern:</strong> 100 MCQs | 90 Minutes | +4/-1 Marking</p>
            </div>
          </div>
        )}

        {/* State Level Candidates Benefits */}
        {activeTab === "benefits" && (
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="font-bold text-gray-800 mb-3">💰 Scholarship Grant</h3>
              <p className="text-gray-600">₹25,000 - ₹1,00,000 based on state rank</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="font-bold text-gray-800 mb-3">💼 Internship Opportunities</h3>
              <p className="text-gray-600">Top 50 state rankers get paid internships</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="font-bold text-gray-800 mb-3">🎓 Mentorship Program</h3>
              <p className="text-gray-600">Guidance from IIT/NIT alumni</p>
            </div>
            <div className="bg-white rounded-xl shadow-md p-5">
              <h3 className="font-bold text-gray-800 mb-3">🏅 State Level Felicitation</h3>
              <p className="text-gray-600">Ceremony with Education Minister</p>
            </div>
            <div className="bg-green-50 rounded-xl p-4 text-center border border-green-200">
              <p className="font-medium text-green-700">✨ State Topper: Additional ₹2 Lakhs + Direct Entry to Nationals</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}