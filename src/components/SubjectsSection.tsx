"use client";
import { useState } from "react";
import { Trophy, Star, Medal, Crown, Zap, BookOpen } from "lucide-react";

interface SubjectLevel {
  level: number;
  name: string;
  subjects: string[];
  icon: any;
  color: string;
  prize: string;
  candidates: string;
  examType: string;
}

export default function SubjectsSection() {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const levels: SubjectLevel[] = [
    {
      level: 1,
      name: "School & College Level",
      subjects: [
        "Flower", "Vegetable", "Fish", "Math's", "Synonym",
        "Words", "First Women India", "First India", "First Bengal", "GK"
      ],
      icon: Trophy,
      color: "text-amber-600",
      prize: "₹1,00,000",
      candidates: "1,93,821 Candidates",
      examType: "Online Exam"
    },
    {
      level: 2,
      name: "Block Level",
      subjects: [
        "National Flag", "National Bird", "National Animal", "National Anthem",
        "Government Projects", "Phrasal Verbs", "Human Body", "GK"
      ],
      icon: Star,
      color: "text-sky-600",
      prize: "₹2,00,000",
      candidates: "50,000+ Candidates",
      examType: "Online Exam"
    },
    {
      level: 3,
      name: "District Level",
      subjects: [
        "All Prime Minister", "All Chief Minister", "Full Form", "World First",
        "National Agencies", "Pseudonym", "Indian Dances", "Capital & Currency",
        "Awards", "News Agencies", "Games", "GK"
      ],
      icon: Medal,
      color: "text-emerald-600",
      prize: "₹10,00,000",
      candidates: "10,000+ Candidates",
      examType: "Offline Exam"
    },
    {
      level: 4,
      name: "State Level",
      subjects: ["GK", "Academy", "Current Affairs", "Indian Politics"],
      icon: Crown,
      color: "text-indigo-600",
      prize: "₹1,00,00,000",
      candidates: "1,900 Candidates",
      examType: "Grand Championship"
    },
    {
      level: 5,
      name: "National Level",
      subjects: ["All Subjects", "Advanced GK", "Current Affairs", "International Relations"],
      icon: Zap,
      color: "text-rose-600",
      prize: "₹1,00,00,000",
      candidates: "636 Candidates",
      examType: "Final Battle"
    }
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Box - Gray 900 */}
        <div className="bg-gray-900 rounded-3xl p-10 mb-16 text-center shadow-xl">
          <div className="space-y-3">
            <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm font-medium text-white">
              📚 KNOWLEDGE PATH
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              Unlock Knowledge at <span className="text-blue-400">Every Step</span>
            </h2>
            <p className="text-gray-300 text-lg">
              5 Levels • 50+ Subjects • Grand Prize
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
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                {/* Level Header */}
                <div className="bg-gray-50 p-5 border-b border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Icon className={`h-6 w-6 ${level.color}`} />
                      <h3 className="text-xl font-bold text-gray-800">Level {level.level}</h3>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${level.color.replace('text', 'bg')} bg-opacity-10`} style={{ backgroundColor: `${level.color.replace('text', '')}20` }}>
                      {level.examType}
                    </span>
                  </div>
                  <p className="text-gray-600 font-medium">{level.name}</p>
                </div>

                {/* Prize Info */}
                <div className="p-5 bg-white border-b border-gray-100">
                  <div className="text-center">
                    <p className="text-3xl font-bold text-gray-800 mb-1">{level.prize}</p>
                    <p className="text-sm text-gray-500">{level.candidates}</p>
                  </div>
                </div>

                {/* Subjects List */}
                <div className="p-5">
                  <p className="text-sm font-semibold text-gray-700 mb-3">Subjects Covered:</p>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {level.subjects.map((subject, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedSubject(subject)}
                        className="w-full text-left px-3 py-2 hover:bg-gray-50 rounded-lg transition-colors flex items-center justify-between group"
                      >
                        <span className="text-sm text-gray-600">{subject}</span>
                        <BookOpen className="h-3 w-3 text-gray-300 group-hover:text-gray-500" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* View Details Button */}
                <div className="p-5 pt-0">
                  <button className="w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-xl transition-colors">
                    View Full Syllabus →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Prize Distribution Banner */}
        <div className="bg-gradient-to-r from-gray-100 to-gray-200 rounded-2xl p-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-blue-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Total Prize Pool</p>
                <p className="text-2xl font-bold text-gray-800">₹11.65 CRORE+</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-blue-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Total Winners</p>
                <p className="text-2xl font-bold text-gray-800">636 Students</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-blue-500 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Registration</p>
                <p className="text-2xl font-bold text-green-600">Open Now 🔥</p>
              </div>
            </div>
          </div>
        </div>

        {/* Level Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
            <Trophy className="h-3 w-3 text-amber-600" />
            <span className="text-gray-600">Level 1</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
            <Star className="h-3 w-3 text-sky-600" />
            <span className="text-gray-600">Level 2</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
            <Medal className="h-3 w-3 text-emerald-600" />
            <span className="text-gray-600">Level 3</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
            <Crown className="h-3 w-3 text-indigo-600" />
            <span className="text-gray-600">Level 4</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
            <Zap className="h-3 w-3 text-rose-600" />
            <span className="text-gray-600">Level 5</span>
          </div>
        </div>
      </div>

      {/* Subject Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6">
            <h3 className="text-xl font-bold text-gray-800 mb-2">Subject Details</h3>
            <p className="text-gray-600 mb-4">You selected: <span className="font-semibold">{selectedSubject}</span></p>
            <p className="text-sm text-gray-500 mb-6">This subject will be covered in the exam according to the level syllabus.</p>
            <button
              onClick={() => setSelectedSubject(null)}
              className="w-full px-4 py-2 bg-gray-900 text-white rounded-xl hover:bg-gray-800 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}