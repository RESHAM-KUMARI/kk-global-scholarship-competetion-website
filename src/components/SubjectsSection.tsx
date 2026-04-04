"use client";
import { useState } from "react";
import { BookOpen } from "lucide-react";

interface SubjectLevel {
  level: number;
  name: string;
  subjects: string[];
}

export default function SubjectsSection() {  // Removed : JSX.Element
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  const levels: SubjectLevel[] = [
    {
      level: 1,
      name: "School College Level",
      subjects: [
        "Flower", "Vegetable", "Fish", "Math's", "Synonym",
        "Words", "First Women India", "First India", "First Bengal", "GK"
      ]
    },
    {
      level: 2,
      name: "Block Level",
      subjects: [
        "National Flag", "National Bird", "National Animal", "National Anthem",
        "Government Projects", "Phrasal Verbs", "Human Body", "GK"
      ]
    },
    {
      level: 3,
      name: "District Level",
      subjects: [
        "All Prime Minister", "All Chief Minister", "Full Form", "World First",
        "National Agencies", "Pseudonym", "Indian Dances", "Capital & Currency",
        "Awards", "News Agencies", "Games", "GK"
      ]
    },
    {
      level: 4,
      name: "State Level",
      subjects: ["GK", "Academy"]
    },
    {
      level: 5,
      name: "National Level",
      subjects: ["All Subjects", "Advanced GK", "Current Affairs"]
    }
  ];

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Unlock Knowledge at Every Step</h2>
        <p className="text-center text-gray-600 mb-12">5 Levels • 35+ Subjects • Grand Prize</p>
        
        <div className="grid md:grid-cols-3 gap-8">
          {levels.map((level) => (
            <div key={level.level} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4">
                <h3 className="text-2xl font-bold text-white">Level {level.level}</h3>
                <p className="text-white text-sm">{level.name}</p>
              </div>
              <div className="p-4">
                <div className="space-y-2">
                  {level.subjects.map((subject, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedSubject(subject)}
                      className="w-full text-left px-3 py-2 hover:bg-blue-50 rounded-lg transition-colors flex items-center justify-between"
                    >
                      <span>{subject}</span>
                      <BookOpen className="h-4 w-4 text-gray-400" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}