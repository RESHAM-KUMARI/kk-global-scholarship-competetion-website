'use client';

import Link from 'next/link';

const categories = [
  { 
    id: 'first-category',
    name: "First Category", 
    price: "₹321/-", 
    color: "from-blue-500 to-blue-600",
    examDate: "15 April 2026",
    seats: "500 Seats"
  },
  { 
    id: 'second-category',
    name: "Second Category", 
    price: "₹421/-", 
    color: "from-green-500 to-green-600",
    examDate: "16 April 2026",
    seats: "500 Seats"
  },
  { 
    id: 'third-category',
    name: "Third Category", 
    price: "₹521/-", 
    color: "from-purple-500 to-purple-600",
    examDate: "17 April 2026",
    seats: "500 Seats"
  },
];

export default function ScholarshipCategories() {
  return (
    <div className="bg-gradient-to-b from-gray-50 to-gray-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Registration Now Open - Pehle ye */}
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-8 mb-12 text-center text-white shadow-xl">
          <div className="animate-pulse">
            <span className="inline-block px-4 py-1 bg-white bg-opacity-20 rounded-full text-sm font-semibold mb-4">
              🔥 Limited Time Offer
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-3">
            Registration Now Open!
          </h2>
          <p className="text-xl">First Come, First Serve Basis</p>
        </div>

        {/* Heading */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-blue-600">KK PADHO INDIA</span>
            <span className="text-gray-800"> SCHOLARSHIP</span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full mb-6"></div>
          
          {/* 3 Categories Badge */}
          <div className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-full shadow-md">
            <span className="text-2xl">📚</span>
            <span className="font-semibold text-gray-700">3 Categories Available</span>
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {categories.map((cat) => (
            <div key={cat.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all hover:scale-105">
              <div className={`bg-gradient-to-r ${cat.color} p-6 text-white text-center`}>
                <h3 className="text-2xl font-bold">{cat.name}</h3>
                <p className="text-sm opacity-90 mt-1">📅 {cat.examDate}</p>
              </div>
              <div className="p-6 text-center">
                <p className="text-4xl font-bold text-gray-800 mb-2">{cat.price}</p>
                <p className="text-gray-500 text-sm mb-6">🎯 {cat.seats}</p>
                <Link 
                  href={`/scholarship-categories/${cat.id}`}
                  className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors w-full"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Any One Can Take Exam Here - Last me ye */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-center text-white">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <span className="text-5xl">✨</span>
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Any One Can Take The Exam Here!
              </h3>
              <p className="text-lg opacity-90">No age limit • No educational qualification required</p>
            </div>
            <span className="text-5xl">🎯</span>
          </div>
        </div>
      </div>
    </div>
  );
}