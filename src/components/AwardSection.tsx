"use client";
import { useState } from "react";
import { Sparkles, Gift, Star, Crown, Medal, Zap, Trophy } from "lucide-react";

interface Particle {
  id: number;
  x: number;
  y: number;
  type: string;
}

export default function AwardSection() {
  const [showAwardEffect, setShowAwardEffect] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  const triggerAwardEffect = () => {
    setShowAwardEffect(true);
    
    const newParticles = [];
    for (let i = 0; i < 100; i++) {
      newParticles.push({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        type: ['🎆', '🎇', '✨', '💥', '🎉', '🏆', '⭐', '🌟', '⚡', '🔥'][Math.floor(Math.random() * 10)]
      });
    }
    setParticles(newParticles);
    
    setTimeout(() => {
      setShowAwardEffect(false);
      setParticles([]);
    }, 3000);
  };

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-red-900 to-orange-900 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
         
          <p className="text-xl text-gray-300">Where dreams explode into reality! ✨</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Main Award Card */}
          <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/20">
            <div className="text-center">
              <Trophy className="h-32 w-32 text-yellow-400 mx-auto mb-6" />
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center bg-white/5 rounded-lg p-4">
                  <span className="text-gray-300">Grand Prize award</span>
                  <span className="text-3xl font-bold text-yellow-400">₹5,00,00,000</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 rounded-lg p-4">
                  <span className="text-gray-300">Gold Trophy</span>
                  <span className="text-xl font-bold text-yellow-400">1 Kg Pure Gold</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 rounded-lg p-4">
                  <span className="text-gray-300">Recognition</span>
                  <span className="text-green-400 font-semibold">By Govt. of India</span>
                </div>

<div className="flex justify-between items-center bg-white/5 rounded-lg p-4">
                  <span className="text-gray-300">Recognition</span>
                  <span className="text-green-400 font-semibold">By Govt. of India</span>
                </div>

              </div>
              

              <button
                onClick={triggerAwardEffect}
                className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <span className="flex items-center justify-center gap-3">
                  <Sparkles className="h-5 w-5" />
                  Burst the Award Celebration!
                  <Sparkles className="h-5 w-5" />
                </span>
              </button>
            </div>
          </div>

          {/* Award Details */}
          <div className="space-y-6">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Gift className="h-6 w-6 text-yellow-400" />
                <h3 className="text-2xl font-bold text-white">Premium Prize Package</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-400">₹5 Cr</div>
                  <div className="text-sm text-gray-400">Cash Prize</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-400">1 Kg</div>
                  <div className="text-sm text-gray-400">Gold Trophy</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-400">100+</div>
                  <div className="text-sm text-gray-400">Winners</div>
                </div>
                <div className="text-center p-4 bg-white/5 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-400">Global</div>
                  <div className="text-sm text-gray-400">Recognition</div>
                </div>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Crown className="h-8 w-8 text-white" />
                <h3 className="text-2xl font-bold text-white">Special Bonus for Top 100</h3>
              </div>
              <p className="text-white text-lg">
                All top 100 winners will receive an additional ₹10 Lakhs and a spectacular 
                Pathakha Fireworks Celebration at your hometown!
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bursting Crackers Effect Overlay */}
      {showAwardEffect && (
        <div className="fixed inset-0 pointer-events-none z-50">
          <div className="absolute inset-0 bg-black/50"></div>
          {particles.map((particle) => (
            <div
              key={particle.id}
              className="absolute text-4xl"
              style={{
                left: `${particle.x}%`,
                top: `${particle.y}%`,
                animation: `burst 1s ease-out forwards`,
              }}
            >
              {particle.type}
            </div>
          ))}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-8xl font-bold text-white text-center animate-pulse">
              🎉🏆🎊
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes burst {
          0% {
            opacity: 1;
            transform: scale(0) rotate(0deg);
          }
          100% {
            opacity: 0;
            transform: scale(2) rotate(180deg);
          }
        }
      `}</style>
    </div>
  );
}