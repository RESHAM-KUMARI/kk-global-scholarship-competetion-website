"use client";
import { useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import Link from "next/link";

const questions = [
  {
    text: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Venus", "Jupiter"],
    correct: 1,
  },
  {
    text: "What is the capital of India?",
    options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
    correct: 1,
  },
  {
    text: "Who wrote the Indian National Anthem?",
    options: ["Bankim Chandra", "Sarojini Naidu", "Rabindranath Tagore", "Mahatma Gandhi"],
    correct: 2,
  },
];

export default function DemoQuestionPage() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    if (idx === questions[current].correct) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
    } else {
      setShowResult(true);
    }
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <Link href="/#award-section" className="inline-flex items-center gap-2 text-gray-600 mb-8 hover:text-blue-600">
            <ArrowLeft className="h-5 w-5" /> Back
          </Link>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Your Score</h2>
            <div className="text-6xl font-bold text-blue-600 mb-4">{score}/{questions.length}</div>
            <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-6 py-2 rounded-xl">
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <Link href="/#award-section" className="inline-flex items-center gap-2 text-gray-600 mb-8 hover:text-blue-600">
          <ArrowLeft className="h-5 w-5" /> Back to Award Section
        </Link>
        
        <div className="bg-white rounded-2xl p-8 shadow-lg">
          <div className="mb-6">
            <span className="text-gray-500">Question {current + 1} of {questions.length}</span>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${((current + 1) / questions.length) * 100}%` }}></div>
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-gray-800 mb-6">{questions[current].text}</h3>
          
          <div className="space-y-3 mb-8">
            {questions[current].options.map((opt, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full text-left p-4 rounded-xl transition-all ${
                  selected === idx
                    ? idx === questions[current].correct
                      ? "bg-green-100 border-2 border-green-500"
                      : "bg-red-100 border-2 border-red-500"
                    : selected !== null && idx === questions[current].correct
                    ? "bg-green-100 border-2 border-green-500"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
                disabled={selected !== null}
              >
                <span className="text-gray-800">{String.fromCharCode(65 + idx)}. {opt}</span>
              </button>
            ))}
          </div>
          
          {selected !== null && (
            <button onClick={handleNext} className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold">
              {current < questions.length - 1 ? "Next Question" : "View Result"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}