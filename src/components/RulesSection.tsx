"use client";
import { CheckCircle, ArrowRight, BookOpen, Trophy, Star, Medal, Crown, Zap, ExternalLink } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface Subject {
  name: string;
  number: number;
}

interface Level {
  level: number;
  name: string;
  title: string;
  examType: string;
  subjects: Subject[];
  icon: any;
  color: string;
  bgLight: string;
}

export default function RulesSection() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const levels: Level[] = [
    {
      level: 1,
      name: "School College Level",
      title: "1st Level",
      examType: "Online Based",
      subjects: [
        "Flower", "Vegetable", "Fish", "Math's", "Synonym",
        "Words", "First Women India", "First India", "First Bengal", "GK"
      ].map((name, idx) => ({ name, number: idx + 1 })),
      icon: BookOpen,
      color: "text-amber-600",
      bgLight: "bg-amber-50"
    },
    {
      level: 2,
      name: "Block Level",
      title: "2nd Level",
      examType: "Online Based",
      subjects: [
        "National Flag", "National Bird", "National Animal", "National Anthem",
        "Government Projects", "Phrasal Verbs", "Human Body", "GK"
      ].map((name, idx) => ({ name, number: idx + 1 })),
      icon: Star,
      color: "text-sky-600",
      bgLight: "bg-sky-50"
    },
    {
      level: 3,
      name: "District Level",
      title: "3rd Level",
      examType: "Offline Competition",
      subjects: [
        "All Prime Minister", "All Chief Minister", "Full Form", "World First",
        "National Agencies", "Pseudonym", "Indian Dances", "Capital & Currency",
        "Awards", "News Agencies", "Games", "GK"
      ].map((name, idx) => ({ name, number: idx + 1 })),
      icon: Medal,
      color: "text-emerald-600",
      bgLight: "bg-emerald-50"
    },
    {
      level: 4,
      name: "State Level",
      title: "4th Level",
      examType: "Offline Competition",
      subjects: [
        "GK", "Academy"
      ].map((name, idx) => ({ name, number: idx + 1 })),
      icon: Crown,
      color: "text-indigo-600",
      bgLight: "bg-indigo-50"
    },
    {
      level: 5,
      name: "National Level",
      title: "5th Level",
      examType: "Grand Finale",
      subjects: [
        "All Subjects", "Advanced GK", "Current Affairs"
      ].map((name, idx) => ({ name, number: idx + 1 })),
      icon: Zap,
      color: "text-rose-600",
      bgLight: "bg-rose-50"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section with bg-gray-900 Box */}
        <div className="bg-gray-900 rounded-3xl p-10 mb-16 text-center shadow-xl">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              <Trophy className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white">2024 EDITION</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              KK Padho India
            </h2>
            
            <p className="text-xl text-blue-300 font-medium">
              Global Scholarship Competition
            </p>
            
            <div className="w-24 h-0.5 bg-white/20 mx-auto my-4"></div>
            
            <p className="text-lg text-gray-300">
              From School to State Level
            </p>
          </div>
        </div>

        {/* Unlock Knowledge Section */}
        <div className="text-center mb-16">
          <p className="text-2xl font-semibold text-slate-700 mb-4">
            Unlock Knowledge at Every Step
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <span className="text-amber-600 font-bold">5</span>
              <span className="text-slate-600">Levels</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <span className="text-sky-600 font-bold">35+</span>
              <span className="text-slate-600">Subjects</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <span className="text-emerald-600 font-bold">₹1Cr+</span>
              <span className="text-slate-600">Grand Prize</span>
            </div>
          </div>
        </div>

        {/* Levels Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {levels.map((level) => {
            const Icon = level.icon;
            return (
              <div key={level.level} className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100">
                {/* Level Header */}
                <div className={`${level.bgLight} p-5 border-b border-slate-100`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-5 w-5 ${level.color}`} />
                      <h3 className="text-lg font-bold text-slate-800">{level.title}</h3>
                    </div>
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${level.bgLight} ${level.color}`}>
                      {level.examType}
                    </span>
                  </div>
                  <p className="text-slate-700 font-semibold">{level.name}</p>
                </div>

                {/* Subjects List */}
                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Level Progress</p>
                    <p className="text-xs text-slate-400">{level.subjects.length} Subjects</p>
                  </div>
                  <div className="space-y-2 max-h-80 overflow-y-auto">
                    {level.subjects.map((subject) => (
                      <button
                        key={subject.number}
                        onClick={() => setSelectedSubject(subject.name)}
                        className="w-full text-left px-3 py-2 hover:bg-slate-50 rounded-lg transition-colors flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-mono ${level.color}`}>#{subject.number}</span>
                          <span className="text-sm text-slate-600">{subject.name}</span>
                        </div>
                        <BookOpen className="h-3 w-3 text-slate-300 group-hover:text-slate-500" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Info Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 text-center border border-blue-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-1 h-10 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm font-semibold text-slate-700">School to State Level</p>
                <p className="text-xs text-slate-500">Win Exciting Prizes • Test Your Knowledge</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-600">💡 Click on any subject to explore detailed syllabus</span>
            </div>
            <Link 
              href="/scholarship-rules"
              className="inline-flex items-center gap-2 px-4 py-2 bg-white text-blue-600 text-sm font-semibold rounded-xl hover:shadow-md transition-all border border-blue-200"
            >
              View Full Details
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Subject Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Subject Details</h3>
            <p className="text-slate-600 mb-4">
              You selected: <span className="font-semibold text-blue-600">{selectedSubject}</span>
            </p>
            <div className="bg-slate-50 rounded-xl p-4 mb-6">
              <p className="text-sm text-slate-600 mb-2">📚 What you'll learn:</p>
              <ul className="text-sm text-slate-500 space-y-1">
                <li>• Complete syllabus coverage</li>
                <li>• Chapter-wise practice tests</li>
                <li>• Previous year questions</li>
                <li>• Expert video lectures</li>
              </ul>
            </div>
            <button
              onClick={() => setSelectedSubject(null)}
              className="w-full px-4 py-2 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}