'use client';

import Link from 'next/link';

const categories = [
  { 
    id: 'first-category',
    name: "First Category", 
    price: "₹321/-", 
    color: "#3B82F6",
    bgLight: "#EFF6FF",
    examDate: "15 April 2026",
    seats: "500 Seats"
  },
  { 
    id: 'second-category',
    name: "Second Category", 
    price: "₹421/-", 
    color: "#10B981",
    bgLight: "#ECFDF5",
    examDate: "16 April 2026",
    seats: "500 Seats"
  },
  { 
    id: 'third-category',
    name: "Third Category", 
    price: "₹521/-", 
    color: "#8B5CF6",
    bgLight: "#F5F3FF",
    examDate: "17 April 2026",
    seats: "500 Seats"
  },
];

export default function ScholarshipCategories() {
  return (
    <div id="scholarship-categories" className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Registration Now Open - Simple Banner */}
        <div className="bg-gray-900 rounded-3xl p-10 mb-16 text-center text-white">
          <div className="space-y-3">
            <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm font-medium tracking-wide">
              LIMITED SEATS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Registration Now Open
            </h2>
            <p className="text-gray-300 text-lg">First Come, First Serve Basis</p>
          </div>
        </div>

        {/* Heading - Simple */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            <span className="text-gray-900">KK PADHO INDIA</span>
          </h1>
          <p className="text-gray-500 text-lg mb-4">SCHOLARSHIP PROGRAM</p>
          <div className="w-16 h-0.5 bg-gray-300 mx-auto"></div>
          
          {/* 3 Categories Badge - Simple */}
          <div className="mt-6">
            <span className="inline-flex items-center gap-2 text-gray-600">
              <span className="text-xl">📚</span>
              <span className="font-medium">3 Categories Available</span>
            </span>
          </div>
        </div>

        {/* Categories Grid - Clean Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              {/* Card Header */}
              <div 
                className="p-6 text-center border-b border-gray-100"
                style={{ backgroundColor: cat.bgLight }}
              >
                <h3 
                  className="text-xl font-semibold mb-2"
                  style={{ color: cat.color }}
                >
                  {cat.name}
                </h3>
                <p className="text-gray-500 text-sm">📅 {cat.examDate}</p>
              </div>
              
              {/* Card Body */}
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-gray-900 mb-2">{cat.price}</p>
                <p className="text-gray-400 text-sm mb-6">🎯 {cat.seats}</p>
                <Link 
                  href={`/scholarship-categories/${cat.id}`}
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-2.5 border border-gray-200 rounded-xl text-gray-700 font-medium hover:border-gray-300 hover:bg-gray-50 transition-all"
                >
                  View Details
                  <span className="text-lg">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Any One Can Take Exam - Clean Banner */}
        <div className="bg-gray-50 rounded-3xl p-10 text-center">
          <div className="space-y-3">
            <span className="text-3xl block">✨</span>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-900">
              Any One Can Take The Exam Here!
            </h3>
            <p className="text-gray-500">
              No age limit • No educational qualification required
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}