"use client";
import { useState, useEffect } from "react";
import { 
  Trophy, Award, Users, ArrowRight, ChevronRight, Sparkles, Star, Crown 
} from "lucide-react";
import Link from "next/link";

interface StatItem {
  icon: typeof Trophy | typeof Award | typeof Users;
  title: string;
  color: string;
  gradient: string;
  description: string;
}

export default function HeroSection() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [timeLeft, setTimeLeft] = useState({
    days: 15,
    hours: 8,
    minutes: 24,
    seconds: 32
  });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        }
        return prev;
      });
    }, 1000);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      clearInterval(timer);
    };
  }, []);

  const stats: StatItem[] = [
    { 
      icon: Trophy, 
      title: "1Kg Pure Gold Trophy", 
      color: "text-blue-400",
      gradient: "from-blue-500 to-cyan-500",
      description: "Premium Quality" 
    },
    { 
      icon: Star, 
      title: "1932 Crorepatis", 
      color: "text-purple-400",
      gradient: "from-purple-500 to-pink-500",
      description: "Life Changing Prize" 
    },
    { 
      icon: Crown, 
      title: "Govt. Of India Approved", 
      color: "text-emerald-400",
      gradient: "from-emerald-500 to-teal-500",
      description: "Official Recognition" 
    },
  ];

  return (
    <>
      <div className="relative min-h-screen overflow-hidden">
        {/* Video Background */}
        <div className="absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            className="absolute top-0 left-0 w-full h-full object-cover"
          >
            <source src="/videos/live3.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
        </div>

        {/* Animated Glow Effect */}
        <div 
          className="absolute w-96 h-96 rounded-full bg-blue-500/20 blur-3xl animate-pulse"
          style={{
            left: `${mousePosition.x * 0.05}px`,
            top: `${mousePosition.y * 0.05}px`,
            transition: 'all 0.3s ease-out'
          }}
        ></div>

        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 min-h-screen flex items-center">
            <div className="w-full text-center">
              {/* Badge - Centered */}
              <div className="mb-6 animate-fade-in">
                <div className="bg-white/10 backdrop-blur-md rounded-full px-5 py-1.5 border border-white/20 inline-block">
                  <span className="text-blue-400 font-medium text-sm">🏆 2024 Edition • Limited Slots Available</span>
                </div>
              </div>
              
              {/* Main Heading - Centered */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-5 animate-slide-up">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                  KK PADHO INDIA
                </span>
                <br />
                <span className="text-white text-2xl md:text-3xl">PRESENTS</span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent text-3xl md:text-4xl">
                  GLOBAL SCHOLARSHIP
                </span>
                <br />
                <span className="text-white text-3xl md:text-4xl">COMPETITION</span>
              </h1>
              
              {/* Description - Centered */}
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl mx-auto animate-slide-up-delay-1">
                1932 Candidates Will Become Crorepatis in this Competition.
                <span className="block text-blue-400 text-base mt-2">Join the revolution in education!</span>
              </p>
              
              {/* Stats Cards - Centered */}
              <div className="flex flex-wrap justify-center gap-5 mb-10 animate-slide-up-delay-2">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="group relative">
                      <div className={`absolute inset-0 bg-gradient-to-r ${stat.gradient} rounded-xl blur-xl opacity-20 group-hover:opacity-40 transition-all duration-300`}></div>
                      <div className="relative bg-white/10 backdrop-blur-lg px-5 py-4 rounded-xl shadow-lg text-center border border-white/20 hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-white/20 min-w-[180px]">
                        <Icon className={`h-10 w-10 ${stat.color} mx-auto mb-2 group-hover:scale-110 transition-transform duration-300`} />
                        <h3 className="font-semibold text-base text-white mb-1">{stat.title}</h3>
                        <p className="text-xs text-gray-300">{stat.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons - Centered */}
              <div className="flex flex-wrap justify-center gap-4 animate-slide-up-delay-3">
                <Link
                  href="/get-exam"
                  className="group relative inline-flex items-center px-7 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-semibold rounded-full hover:from-blue-400 hover:to-cyan-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <span className="relative z-10 flex items-center gap-2 text-sm md:text-base">
                    Get Exam Now
                    <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                
                <Link
                  href="/awards"
                  className="inline-flex items-center px-7 py-3 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300 text-sm md:text-base"
                >
                  View Awards
                  <ChevronRight className="ml-2 h-4 w-4" />
                </Link>
              </div>

              {/* Countdown Timer - Centered */}
              <div className="mt-10 animate-slide-up-delay-3">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-3 inline-flex items-center gap-4 border border-white/20">
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-400">{timeLeft.days}</div>
                    <div className="text-xs text-gray-300">Days</div>
                  </div>
                  <div className="text-xl font-bold text-white">:</div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-400">{String(timeLeft.hours).padStart(2, '0')}</div>
                    <div className="text-xs text-gray-300">Hours</div>
                  </div>
                  <div className="text-xl font-bold text-white">:</div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-400">{String(timeLeft.minutes).padStart(2, '0')}</div>
                    <div className="text-xs text-gray-300">Minutes</div>
                  </div>
                  <div className="text-xl font-bold text-white">:</div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-400">{String(timeLeft.seconds).padStart(2, '0')}</div>
                    <div className="text-xs text-gray-300">Seconds</div>
                  </div>
                  <div className="ml-3 text-xs text-gray-300">Registration Closing Soon!</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-9 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
        .animate-slide-up {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
          animation-delay: 0.2s;
        }
        .animate-slide-up-delay-1 {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
          animation-delay: 0.4s;
        }
        .animate-slide-up-delay-2 {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
          animation-delay: 0.6s;
        }
        .animate-slide-up-delay-3 {
          animation: slide-up 0.6s ease-out forwards;
          opacity: 0;
          animation-delay: 0.8s;
        }
      `}</style>
    </>
  );
}