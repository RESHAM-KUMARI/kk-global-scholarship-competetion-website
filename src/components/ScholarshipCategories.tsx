'use client';

import Link from 'next/link';

const categories = [
  { 
    id: 'first-category',
    name: "First Category", 
    price: "₹333/-", 
    color: "#101010",
    bgLight: "#0f1011",
    examDate: "For Govt.Students",
    seats: "Limited Seats"
  },
  { 
    id: 'second-category',
    name: "Second Category", 
    price: "₹444/-", 
    color: "gray-900",
    bgLight: "#F9FAFB",
    examDate: "For Private Students",
    seats: "Limited Seats"
  },
  { 
    id: 'third-category',
    name: "Third Category", 
    price: "₹555/-", 
    color: "#6B7280",
    bgLight: "#F9FAFB",
    examDate: "For Public",
    seats: "Limited Seats"
  }
];

export default function ScholarshipCategories() {
  return (
    <div id="scholarship-categories" className="bg-white min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Registration Now Open - Gray 900 Banner */}
        <div className="bg-gray-900 rounded-3xl p-10 mb-16 text-center text-white shadow-xl">
          <div className="space-y-3">
            <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm font-medium tracking-wide backdrop-blur-sm">
              LIMITED SEATS
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
              Registration Now Open
            </h2>
            <p className="text-gray-300 text-lg">First Come, First Serve Basis</p>
          </div>
        </div>

        {/* Heading Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-3">
            <span className="text-gray-800">KK PADHO INDIA</span>
          </h1>
          <p className="text-gray-500 text-lg mb-4">SCHOLARSHIP PROGRAM</p>
          <div className="w-16 h-0.5 bg-gray-300 mx-auto rounded-full"></div>
          
          <div className="mt-6">
            <span className="inline-flex items-center gap-2 text-gray-600">
              <span className="text-xl">📚</span>
              <span className="font-medium">3 Categories Available</span>
            </span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {categories.map((cat) => (
            <div 
              key={cat.id} 
              className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Card Header */}
              <div 
                className="p-6 text-center border-b border-gray-100"
                style={{ backgroundColor: cat.bgLight }}
              >
                <h3 
                  className="text-xl font-semibold mb-2 text-gray-800"
                >
                  {cat.name}
                </h3>
                <p className="text-gray-500 text-sm">📅 {cat.examDate}</p>
              </div>
              
              {/* Card Body */}
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-gray-800 mb-2">{cat.price}</p>
                <p className="text-gray-800 text-sm mb-6">🎯 {cat.seats}</p>
                <Link 
                  href={`/scholarship-categories/${cat.id}`}
                  className="inline-flex items-center justify-center gap-2 w-full px-6 py-3 bg-gray-800 text-white font-medium rounded-xl hover:bg-gray-900 transition-all duration-300 group-hover:shadow-lg"
                >
                  <span>View Details</span>
                  <span className="text-lg group-hover:translate-x-1 transition-transform duration-300">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Any One Can Take Exam Banner */}
        <div className="bg-gray-100 rounded-3xl p-10 text-center hover:shadow-lg transition-all duration-300">
          <div className="space-y-3">
            <span className="text-3xl block">✨</span>
            <h3 className="text-2xl md:text-3xl font-semibold text-gray-800">
              Any One Can Take The Exam Here!
            </h3>
            <p className="text-gray-600">
              No age limit • No educational qualification required
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}