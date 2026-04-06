"use client";
import { useState } from "react";
import { Trophy, Star, Medal, Crown, Zap, Award, ExternalLink, Sparkles } from "lucide-react";

interface Level {
  level: number;
  name: string;
  title: string;
  icon: any;
  color: string;
  bgLight: string;
  prize: string;
  candidates: string;
  examType: string;
  badge: string;
}

export default function PrizeLevels() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);

  const levels: Level[] = [
    {
      level: 1,
      name: "Champion's Glory",
      title: "School & College Level",
      icon: Trophy,
      color: "text-amber-600",
      bgLight: "bg-amber-50",
      prize: "₹1,00,000",
      candidates: "1,93,821 Candidates",
      examType: "Online Exam",
      badge: "#1stLevel"
    },
    {
      level: 2,
      name: "Rising Star",
      title: "Block Level Championship",
      icon: Star,
      color: "text-sky-600",
      bgLight: "bg-sky-50",
      prize: "₹2,00,000",
      candidates: "10,971 Candidates",
      examType: "Online Exam",
      badge: "#2ndLevel"
    },
    {
      level: 3,
      name: "Future Icon",
      title: "District Level Battle",
      icon: Medal,
      color: "text-emerald-600",
      bgLight: "bg-emerald-50",
      prize: "₹10,00,000",
      candidates: "9,039 Candidates",
      examType: "Offline Exam",
      badge: "#3rdLevel"
    },
    {
      level: 4,
      name: "Ultimate Champion",
      title: "State Level Showdown",
      icon: Crown,
      color: "text-indigo-600",
      bgLight: "bg-indigo-50",
      prize: "₹1,00,00,000",
      candidates: "1,900 Candidates",
      examType: "Grand Championship",
      badge: "#4thLevel"
    },
    {
      level: 5,
      name: "Grand Master",
      title: "National Level Finale",
      icon: Zap,
      color: "text-rose-600",
      bgLight: "bg-rose-50",
      prize: "₹2,00,00,000",
      candidates: "29 Candidates",
      examType: "Grand Semi Final",
      badge: "#5thLevel"
    }
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Box - Gray 900 */}
        <div className="bg-gray-900 rounded-3xl p-10 mb-16 text-center shadow-xl">
          <div className="space-y-3">
            <span className="inline-flex items-center gap-2 px-4 py-1 bg-white/10 rounded-full text-sm font-medium text-white">
              <Sparkles className="h-4 w-4" />
              PRIZE PARADISE
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Level Up & <span className="text-blue-400">Win Big</span>
            </h2>
            <p className="text-gray-300 text-lg">
              5 Levels • Grand Prize Pool • Become a Crorepati
            </p>
          </div>
        </div>

        {/* Levels Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {levels.map((level) => {
            const Icon = level.icon;
            return (
              <div 
                key={level.level} 
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Level Header */}
                <div className={`${level.bgLight} p-6 text-center border-b border-gray-100`}>
                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-xs font-bold ${level.color} uppercase tracking-wide`}>
                      Level {level.level}
                    </span>
                    <span className="text-xs text-gray-400 font-mono">{level.badge}</span>
                  </div>
                  <Icon className={`h-12 w-12 ${level.color} mx-auto mb-3`} />
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{level.name}</h3>
                  <p className="text-sm text-gray-500">{level.title}</p>
                </div>
                
                {/* Prize Pool */}
                <div className="p-6 text-center border-b border-gray-100">
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">Prize Pool</p>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Trophy className="h-6 w-6 text-yellow-500" />
                    <p className="text-3xl font-bold text-gray-800">{level.prize}</p>
                  </div>
                  <p className="text-sm text-gray-500">{level.candidates}</p>
                </div>
                
                {/* Buttons */}
                <div className="p-6 space-y-3">
                  <button 
                    onClick={() => window.location.href = '/online-exam'}
                    className="w-full px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    {level.examType}
                  </button>
                  
                  <button 
                    onClick={() => setSelectedLevel(level)}
                    className="w-full px-4 py-2.5 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Award className="h-4 w-4" />
                    All Prizes →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prize Distribution Banner */}
        <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-8 text-center border border-gray-200">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-gradient-to-b from-amber-500 to-rose-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Total Prize Pool</p>
                <p className="text-2xl font-bold text-gray-800">₹3.13 CRORE+</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-gradient-to-b from-amber-500 to-rose-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Total Winners</p>
                <p className="text-2xl font-bold text-gray-800">2,00,000+</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-gradient-to-b from-amber-500 to-rose-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Registration Status</p>
                <p className="text-2xl font-bold text-green-600">Open Now 🔥</p>
              </div>
            </div>
          </div>
        </div>

        {/* Level Tags */}
        <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
          {levels.map((level) => (
            <div key={level.level} className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
              <level.icon className={`h-3 w-3 ${level.color}`} />
              <span className="text-gray-600">Level {level.level}</span>
            </div>
          ))}
        </div>
      </div>

      {/* All Prizes Modal */}
      {selectedLevel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 animate-fadeIn">
            <div className="text-center mb-4">
              <selectedLevel.icon className={`h-12 w-12 ${selectedLevel.color} mx-auto mb-3`} />
              <h3 className="text-2xl font-bold text-gray-800">{selectedLevel.name}</h3>
              <p className="text-gray-500">{selectedLevel.title}</p>
            </div>
            
            <div className="space-y-3 border-t border-b border-gray-100 py-4 my-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">🥇 1st Prize</span>
                <span className="font-bold text-gray-800">{selectedLevel.prize}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">🥈 2nd Prize</span>
                <span className="font-bold text-gray-800">₹{parseInt(selectedLevel.prize.replace(/[^0-9]/g, '')) * 0.5}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">🥉 3rd Prize</span>
                <span className="font-bold text-gray-800">₹{parseInt(selectedLevel.prize.replace(/[^0-9]/g, '')) * 0.25}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">🎯 Participation</span>
                <span className="font-bold text-gray-800">Certificate & Merchandise</span>
              </div>
            </div>
            
            <div className="text-center mb-4">
              <p className="text-sm text-gray-500">Total {selectedLevel.candidates}</p>
              <p className="text-xs text-gray-400 mt-1">{selectedLevel.badge}</p>
            </div>
            
            <button
              onClick={() => setSelectedLevel(null)}
              className="w-full px-4 py-2.5 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}