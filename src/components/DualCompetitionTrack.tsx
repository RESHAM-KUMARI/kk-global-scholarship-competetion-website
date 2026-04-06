"use client";
import { Users, GraduationCap, ArrowRight, Trophy, BookOpen, Globe, Medal, Star, Zap } from "lucide-react";

export default function DualCompetitionTrack() {
  return (
    <div className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section with Gray-900 Box */}
        <div className="bg-gray-900 rounded-3xl p-12 mb-16 text-center shadow-xl">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              <Trophy className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white tracking-wide">COMPETITION STRUCTURE 2026</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Dual Competition
            </h2>
            
            <p className="text-2xl text-blue-300 font-medium">
              Students vs Public – One Ultimate Challenge
            </p>
            
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Two paths, one destination. Watch how students and public participants compete through multiple levels to reach the National Championship.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <GraduationCap className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-gray-300">Students Track</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Users className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-gray-300">Public Track</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Medal className="h-4 w-4 text-yellow-400" />
                <span className="text-sm text-gray-300">4 Levels Each</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Zap className="h-4 w-4 text-red-400" />
                <span className="text-sm text-gray-300">National Final</span>
              </div>
            </div>
          </div>
        </div>

        {/* Two Tracks Layout */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          
          {/* Students Track */}
          <div className="bg-gradient-to-b from-blue-50 to-white rounded-2xl p-6 shadow-lg border border-blue-100">
            <div className="text-center mb-6">
              <div className="inline-flex p-3 bg-blue-100 rounded-full mb-3">
                <GraduationCap className="h-8 w-8 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Student Path</h3>
              <p className="text-sm text-slate-500">One Side Student</p>
            </div>
            
            <div className="space-y-3">
              {/* Entry Point */}
              <div className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Entry Point</span>
                  <BookOpen className="h-4 w-4 text-blue-400" />
                </div>
                <p className="font-semibold text-slate-800">Qualifying Exam</p>
              </div>
              
              {/* Level 1 */}
              <div className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Level 1</span>
                  <span className="text-xs text-blue-500">Online</span>
                </div>
                <p className="font-semibold text-slate-800">School & College Level</p>
              </div>
              
              {/* Level 2 */}
              <div className="bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Level 2</span>
                  <span className="text-xs text-blue-500">Online</span>
                </div>
                <p className="font-semibold text-slate-800">Block Level</p>
              </div>
              
              {/* Arrow */}
              <div className="flex justify-center">
                <ArrowRight className="h-6 w-6 text-blue-400 rotate-90" />
              </div>
              
              {/* Merge Point */}
              <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl p-4 text-center text-white">
                <p className="text-sm font-semibold">MERGE PATHS</p>
                <p className="text-xs opacity-90">Offline Exam</p>
              </div>
            </div>
          </div>
          
          {/* Public Track */}
          <div className="bg-gradient-to-b from-purple-50 to-white rounded-2xl p-6 shadow-lg border border-purple-100">
            <div className="text-center mb-6">
              <div className="inline-flex p-3 bg-purple-100 rounded-full mb-3">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Public Path</h3>
              <p className="text-sm text-slate-500">Another Side Public</p>
            </div>
            
            <div className="space-y-3">
              {/* Entry Point */}
              <div className="bg-white rounded-xl p-4 border border-purple-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Entry Point</span>
                  <BookOpen className="h-4 w-4 text-purple-400" />
                </div>
                <p className="font-semibold text-slate-800">Qualifying Exam</p>
              </div>
              
              {/* Level 1 */}
              <div className="bg-white rounded-xl p-4 border border-purple-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Level 1</span>
                  <span className="text-xs text-purple-500">Online</span>
                </div>
                <p className="font-semibold text-slate-800">School & College Level</p>
              </div>
              
              {/* Level 2 */}
              <div className="bg-white rounded-xl p-4 border border-purple-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-purple-600 uppercase tracking-wide">Level 2</span>
                  <span className="text-xs text-purple-500">Online</span>
                </div>
                <p className="font-semibold text-slate-800">Block Level</p>
              </div>
              
              {/* Arrow */}
              <div className="flex justify-center">
                <ArrowRight className="h-6 w-6 text-purple-400 rotate-90" />
              </div>
              
              {/* Merge Point */}
              <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl p-4 text-center text-white">
                <p className="text-sm font-semibold">MERGE PATHS</p>
                <p className="text-xs opacity-90">Offline Exam</p>
              </div>
            </div>
          </div>
        </div>

        {/* Common Levels After Merge */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {/* Level 3 - District Level */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-6 text-center text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">Level 3</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded">Offline</span>
            </div>
            <h4 className="text-xl font-bold mb-1">District Level</h4>
            <p className="text-sm opacity-90">Offline Exam</p>
          </div>
          
          {/* Level 4 - National Level */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl p-6 text-center text-white shadow-lg">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">Final Level</span>
              <span className="text-xs bg-white/20 px-2 py-1 rounded">Level 4</span>
            </div>
            <h4 className="text-xl font-bold mb-1">National Level Championship</h4>
            <p className="text-sm opacity-90">Grand Finale</p>
          </div>
        </div>

        {/* Grand Finale Banner */}
        <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8 text-center shadow-xl">
          <div className="flex flex-col items-center gap-4">
            <div className="inline-flex items-center gap-3 bg-white/20 px-6 py-2 rounded-full">
              <Trophy className="h-6 w-6 text-white" />
              <span className="text-xl font-bold text-white">GRAND FINALE</span>
            </div>
            <h3 className="text-3xl font-bold text-white">National Champion Crowned</h3>
            <p className="text-white/90 text-lg max-w-2xl">
              Both paths converge at the National Level for the ultimate showdown
            </p>
          </div>
        </div>

        {/* Journey Summary */}
        <div className="mt-8 text-center">
          <div className="inline-flex flex-wrap justify-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <GraduationCap className="h-4 w-4 text-blue-600" />
              <span className="text-sm text-slate-600">Students Track</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <Users className="h-4 w-4 text-purple-600" />
              <span className="text-sm text-slate-600">Public Track</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <Globe className="h-4 w-4 text-emerald-600" />
              <span className="text-sm text-slate-600">Pan India</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-100 rounded-full">
              <Trophy className="h-4 w-4 text-yellow-600" />
              <span className="text-sm text-slate-600">National Champion</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}