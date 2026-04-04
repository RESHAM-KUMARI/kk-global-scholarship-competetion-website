"use client";
import { useState, useEffect } from "react";
import { 
  Trophy, Award, Users, ArrowRight, ChevronRight 
} from "lucide-react";
import Link from "next/link";

interface StatItem {
  icon: typeof Trophy | typeof Award | typeof Users;
  title: string;
  color: string;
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
    
    // Countdown timer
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
    { icon: Trophy, title: "1Kg Pure Gold Trophy", color: "text-yellow-400", description: "Premium Quality" },
    { icon: Award, title: "1932 Crorepatis", color: "text-orange-400", description: "Life Changing Prize" },
    { icon: Users, title: "Recognition By Govt. Of India", color: "text-green-400", description: "Official Approval" },
  ];

  return (
    <>
      {/* Hero Section with Local Video Background */}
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
            <source src="/videos/live1.mp4" type="video/mp4" />
          </video>
          {/* Enhanced Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
        </div>

        {/* Animated Glow Effect */}
        <div 
          className="absolute w-96 h-96 rounded-full bg-yellow-500/20 blur-3xl animate-pulse"
          style={{
            left: `${mousePosition.x * 0.05}px`,
            top: `${mousePosition.y * 0.05}px`,
            transition: 'all 0.3s ease-out'
          }}
        ></div>

        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-4 py-20 sm:px-6 lg:px-8 min-h-screen flex items-center">
            <div className="w-full">
              {/* Badge */}
              <div className="inline-block mb-6 animate-fade-in">
                <div className="bg-white/10 backdrop-blur-md rounded-full px-6 py-2 border border-white/20">
                  <span className="text-yellow-400 font-semibold">🏆 2024 Edition • Limited Slots Available</span>
                </div>
              </div>
              
              {/* Main Heading */}
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 animate-slide-up">
                <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  KK PADHO INDIA
                </span>
                <br />
                <span className="text-white">PRESENTS</span>
                <br />
                <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  GLOBAL SCHOLARSHIP
                </span>
                <br />
                <span className="text-white">COMPETITION</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl animate-slide-up-delay-1">
                1932 Candidates Will Become Crorepatis in this Competition.
                <span className="block text-yellow-400 text-lg mt-2">Join the revolution in education!</span>
              </p>
              
              {/* Stats Cards */}
              <div className="flex flex-wrap justify-start gap-6 mb-12 animate-slide-up-delay-2">
                {stats.map((stat, idx) => {
                  const Icon = stat.icon;
                  return (
                    <div key={idx} className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-xl blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                      <div className="relative bg-white/10 backdrop-blur-lg p-6 rounded-xl shadow-lg text-center border border-white/20 hover:scale-105 transition-all duration-300 cursor-pointer hover:bg-white/20">
                        <Icon className={`h-12 w-12 ${stat.color} mx-auto mb-3 group-hover:scale-110 transition-transform duration-300`} />
                        <h3 className="font-bold text-lg text-white mb-1">{stat.title}</h3>
                        <p className="text-sm text-gray-300">{stat.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 animate-slide-up-delay-3">
                <Link
                  href="/get-exam"
                  className="group relative inline-flex items-center px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-gray-900 font-bold rounded-full hover:from-yellow-400 hover:to-orange-400 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Exam Now
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                
                <Link
                  href="/awards"
                  className="inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all duration-300"
                >
                  View Awards
                  <ChevronRight className="ml-2 h-5 w-5" />
                </Link>
              </div>

              {/* Countdown Timer */}
              <div className="mt-12 animate-slide-up-delay-3">
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 inline-flex items-center gap-6 border border-white/20">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">{timeLeft.days}</div>
                    <div className="text-xs text-gray-300">Days</div>
                  </div>
                  <div className="text-2xl font-bold text-white">:</div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">{String(timeLeft.hours).padStart(2, '0')}</div>
                    <div className="text-xs text-gray-300">Hours</div>
                  </div>
                  <div className="text-2xl font-bold text-white">:</div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">{String(timeLeft.minutes).padStart(2, '0')}</div>
                    <div className="text-xs text-gray-300">Minutes</div>
                  </div>
                  <div className="text-2xl font-bold text-white">:</div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-yellow-400">{String(timeLeft.seconds).padStart(2, '0')}</div>
                    <div className="text-xs text-gray-300">Seconds</div>
                  </div>
                  <div className="ml-4 text-sm text-gray-300">Registration Closing Soon!</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </>
  );
}