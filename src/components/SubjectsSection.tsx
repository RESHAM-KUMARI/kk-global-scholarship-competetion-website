"use client";
import { useState } from "react";
import { Trophy, Star, Medal, Crown, Zap, Award, ExternalLink, Sparkles, Gift, Users, Calendar, X } from "lucide-react";

interface Level {
  level: number;
  name: string;
  title: string;
  icon: any;
  gradient: string;
  lightBg: string;
  prize: string;
  candidates: string;
  examType: string;
  badge: string;
  date: string;
  examLink: string;
}

export default function PrizeLevels() {
  const [selectedLevel, setSelectedLevel] = useState<Level | null>(null);
  const [showExamModal, setShowExamModal] = useState<Level | null>(null);

  const levels: Level[] = [
    {
      level: 1,
      name: "Champion's Glory",
      title: "School & College Level",
      icon: Trophy,
      gradient: "from-amber-400 to-orange-500",
      lightBg: "bg-amber-50",
      prize: "₹1,00,000",
      candidates: "1,93,821 Candidates",
      examType: "Online Exam",
      badge: "#1stLevel",
      date: "15 April 2026",
      examLink: "/exam/school-college-level"
    },
    {
      level: 2,
      name: "Rising Star",
      title: "Block Level Championship",
      icon: Star,
      gradient: "from-blue-400 to-cyan-500",
      lightBg: "bg-blue-50",
      prize: "₹2,00,000",
      candidates: "10,971 Candidates",
      examType: "Online Exam",
      badge: "#2ndLevel",
      date: "22 April 2026",
      examLink: "/exam/block-level"
    },
    {
      level: 3,
      name: "Future Icon",
      title: "District Level Battle",
      icon: Medal,
      gradient: "from-emerald-400 to-teal-500",
      lightBg: "bg-emerald-50",
      prize: "₹10,00,000",
      candidates: "9,039 Candidates",
      examType: "Offline Exam",
      badge: "#3rdLevel",
      date: "30 April 2026",
      examLink: "/exam/district-level"
    },
    {
      level: 4,
      name: "Ultimate Champion",
      title: "State Level Showdown",
      icon: Crown,
      gradient: "from-indigo-400 to-purple-500",
      lightBg: "bg-indigo-50",
      prize: "₹1,00,00,000",
      candidates: "1,900 Candidates",
      examType: "Grand Championship",
      badge: "#4thLevel",
      date: "10 May 2026",
      examLink: "/exam/state-level"
    },
    {
      level: 5,
      name: "Grand Master",
      title: "National Level Finale",
      icon: Zap,
      gradient: "from-rose-400 to-pink-500",
      lightBg: "bg-rose-50",
      prize: "₹2,00,00,000",
      candidates: "29 Candidates",
      examType: "Grand Semi Final",
      badge: "#5thLevel",
      date: "20 May 2026",
      examLink: "/exam/national-level"
    }
  ];

  const handleExamClick = (level: Level) => {
    setShowExamModal(level);
  };

  const handleAllPrizesClick = (level: Level) => {
    setSelectedLevel(level);
  };

  const handleStartExam = (level: Level) => {
    // Redirect to exam page or open exam
    window.open(level.examLink, '_blank');
    setShowExamModal(null);
  };

  return (
    <div className="bg-gradient-to-br from-slate-50 via-white to-slate-100 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Section - Elegant Header */}
        <div className="relative mb-20">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 rounded-3xl blur-3xl"></div>
          <div className="relative bg-white/80 backdrop-blur-sm rounded-3xl p-12 text-center shadow-xl border border-white/50">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6 shadow-lg">
              <Sparkles className="h-4 w-4 text-white" />
              <span className="text-sm font-semibold text-white tracking-wide">PRIZE PARADISE</span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Level Up & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Win Big</span>
            </h2>
            
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              5 Exciting Levels • ₹3.13 CRORE+ Prize Pool • Become a Crorepati
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-8">
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
                <Users className="h-4 w-4 text-blue-600" />
                <span className="text-sm text-slate-600">2,00,000+ Winners</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
                <Calendar className="h-4 w-4 text-purple-600" />
                <span className="text-sm text-slate-600">Starting 15 April 2026</span>
              </div>
            </div>
          </div>
        </div>

        {/* Levels Grid - Modern Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {levels.map((level) => {
            const Icon = level.icon;
            return (
              <div 
                key={level.level} 
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
              >
                {/* Decorative Gradient Bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${level.gradient}`}></div>
                
                {/* Level Badge */}
                <div className="absolute top-4 right-4">
                  <div className={`px-3 py-1 ${level.lightBg} rounded-full text-xs font-mono font-semibold`} style={{ color: level.gradient.split(' ')[1].replace('from-', '').replace('-500', '-600') }}>
                    {level.badge}
                  </div>
                </div>
                
                {/* Header */}
                <div className={`${level.lightBg} p-8 text-center`}>
                  <div className={`inline-flex p-4 rounded-2xl bg-white shadow-md mb-4`}>
                    <Icon className={`h-10 w-10 bg-gradient-to-r ${level.gradient} bg-clip-text text-transparent`} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-800 mb-1">Level {level.level}</h3>
                  <p className="text-lg font-semibold text-slate-700">{level.name}</p>
                  <p className="text-sm text-slate-500 mt-1">{level.title}</p>
                </div>
                
                {/* Prize Info */}
                <div className="p-6 text-center border-b border-slate-100">
                  <p className="text-xs text-slate-400 uppercase tracking-wider mb-3">Prize Pool</p>
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Gift className="h-6 w-6 text-amber-500" />
                    <p className="text-3xl font-bold text-slate-800">{level.prize}</p>
                  </div>
                  <p className="text-sm text-slate-500">{level.candidates}</p>
                  <p className="text-xs text-slate-400 mt-2">
                    <Calendar className="h-3 w-3 inline mr-1" />
                    {level.date}
                  </p>
                </div>
                
                {/* Buttons - Both Working */}
                <div className="p-6 space-y-3">
                  <button 
                    onClick={() => handleExamClick(level)}
                    className={`w-full px-4 py-2.5 bg-gradient-to-r ${level.gradient} text-white text-sm font-semibold rounded-xl transition-all hover:shadow-lg hover:scale-105 flex items-center justify-center gap-2`}
                  >
                    <ExternalLink className="h-4 w-4" />
                    {level.examType}
                  </button>
                  
                  <button 
                    onClick={() => handleAllPrizesClick(level)}
                    className="w-full px-4 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-xl transition-all flex items-center justify-center gap-2 border border-slate-200"
                  >
                    <Award className="h-4 w-4" />
                    View All Prizes →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Stats Banner - Elegant */}
        <div className="relative mb-16">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur-xl opacity-20"></div>
          <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-slate-100">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent mb-2">
                  ₹3.13 CRORE+
                </div>
                <p className="text-sm text-slate-500">Total Prize Pool</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text text-transparent mb-2">
                  2,00,000+
                </div>
                <p className="text-sm text-slate-500">Total Winners</p>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent mb-2">
                  Open Now
                </div>
                <p className="text-sm text-slate-500">Registration Status</p>
              </div>
            </div>
          </div>
        </div>

        {/* Journey Timeline */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-slate-800 mb-6">Your Journey to Success</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {levels.map((level) => (
              <div key={level.level} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 ${level.lightBg} rounded-full shadow-sm`}>
                  <level.icon className={`h-4 w-4 bg-gradient-to-r ${level.gradient} bg-clip-text text-transparent`} />
                  <span className="text-sm font-medium text-slate-700">Level {level.level}</span>
                </div>
                {level.level < 5 && (
                  <span className="mx-1 text-slate-300">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* All Prizes Modal - Working */}
      {selectedLevel && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
            <div className="flex justify-between items-start mb-4">
              <div className="text-center flex-1">
                <div className={`inline-flex p-3 rounded-2xl ${selectedLevel.lightBg} mb-4`}>
                  <selectedLevel.icon className={`h-10 w-10 bg-gradient-to-r ${selectedLevel.gradient} bg-clip-text text-transparent`} />
                </div>
                <h3 className="text-2xl font-bold text-slate-800">{selectedLevel.name}</h3>
                <p className="text-slate-500 mt-1">{selectedLevel.title}</p>
              </div>
              <button 
                onClick={() => setSelectedLevel(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-3 border-t border-b border-slate-100 py-5 my-5">
              <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="text-xl">🥇</span> 1st Prize
                </span>
                <span className="font-bold text-slate-800">{selectedLevel.prize}</span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="text-xl">🥈</span> 2nd Prize
                </span>
                <span className="font-bold text-slate-800">
                  ₹{parseInt(selectedLevel.prize.replace(/[^0-9]/g, '')) * 0.5}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="text-xl">🥉</span> 3rd Prize
                </span>
                <span className="font-bold text-slate-800">
                  ₹{parseInt(selectedLevel.prize.replace(/[^0-9]/g, '')) * 0.25}
                </span>
              </div>
              <div className="flex justify-between items-center p-2 hover:bg-slate-50 rounded-lg transition-colors">
                <span className="flex items-center gap-2 text-slate-600">
                  <span className="text-xl">🎯</span> Participation
                </span>
                <span className="font-bold text-slate-600">Certificate & Merchandise</span>
              </div>
            </div>
            
            <div className="text-center mb-5">
              <p className="text-sm text-slate-500">Total {selectedLevel.candidates}</p>
              <p className="text-xs text-slate-400 mt-1 font-mono">{selectedLevel.badge}</p>
            </div>
            
            <button
              onClick={() => setSelectedLevel(null)}
              className="w-full px-4 py-3 bg-gradient-to-r from-slate-800 to-slate-900 text-white rounded-xl hover:shadow-lg transition-all"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Exam Modal - Working */}
      {showExamModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl">
            <div className="text-center mb-6">
              <div className={`inline-flex p-3 rounded-2xl ${showExamModal.lightBg} mb-4`}>
                <showExamModal.icon className={`h-10 w-10 bg-gradient-to-r ${showExamModal.gradient} bg-clip-text text-transparent`} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">{showExamModal.examType}</h3>
              <p className="text-slate-500 mt-1">{showExamModal.name} - {showExamModal.title}</p>
            </div>
            
            <div className="space-y-3 bg-slate-50 rounded-xl p-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">📅 Exam Date</span>
                <span className="font-semibold text-slate-800">{showExamModal.date}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">💰 Prize Pool</span>
                <span className="font-semibold text-slate-800">{showExamModal.prize}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">👥 Total Candidates</span>
                <span className="font-semibold text-slate-800">{showExamModal.candidates}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">⏱️ Duration</span>
                <span className="font-semibold text-slate-800">2 Hours</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">📝 Total Questions</span>
                <span className="font-semibold text-slate-800">100 Questions</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowExamModal(null)}
                className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl hover:bg-slate-200 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={() => handleStartExam(showExamModal)}
                className={`flex-1 px-4 py-3 bg-gradient-to-r ${showExamModal.gradient} text-white rounded-xl hover:shadow-lg transition-all`}
              >
                Start Exam →
              </button>
            </div>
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
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}