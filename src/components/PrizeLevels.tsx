import { Trophy, Star, Medal, Crown, LucideIcon } from "lucide-react";
import Link from "next/link";

interface Level {
  levelName: string;
  name: string;
  title: string;
  prize: string;
  candidates: string;
  icon: LucideIcon;
  color: string;
  bgLight: string;
}

export default function PrizeLevels() {
  const levels: Level[] = [
    {
      levelName: "School & College Level",
      name: "School & College Level",
      title: "Online Round",
      prize: "₹50,000",
      candidates: "6,36,000+ Candidates",
      icon: Trophy,
      color: "#3B82F6",
      bgLight: "#EFF6FF",
    },
    {
      levelName: "Block Level",
      name: "Block Level",
      title: "Online Round",
      prize: "₹1,00,000",
      candidates: "50,000+ Candidates",
      icon: Star,
      color: "#10B981",
      bgLight: "#ECFDF5",
    },
    {
      levelName: "District Level",
      name: "District Level",
      title: "Offline Round",
      prize: "₹5,00,000",
      candidates: "10,000+ Candidates",
      icon: Medal,
      color: "#8B5CF6",
      bgLight: "#F5F3FF",
    },
    {
      levelName: "Final Level",
      name: "Final Level",
      title: "National Level (Offline)",
      prize: "₹1,00,00,000",
      candidates: "636 Candidates",
      icon: Crown,
      color: "#EF4444",
      bgLight: "#FEF2F2",
    },
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section - Gray 900 Box */}
        <div className="bg-gray-900 rounded-3xl p-10 mb-16 text-center shadow-xl">
          <div className="space-y-3">
            <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-sm font-medium tracking-wide backdrop-blur-sm">
              PRIZE PARADISE
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
              KK Padho India's <span className="text-gray-300">National Cup</span>
            </h2>
            <p className="text-2xl md:text-3xl font-bold text-gray-200">
              636 Candidates Will Become Crorepatis
            </p>
            <div className="w-20 h-0.5 bg-gray-600 mx-auto my-4"></div>
            <p className="text-gray-300 text-lg">
              Level Wise Prize List
            </p>
          </div>
        </div>

        {/* Levels Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {levels.map((level, index) => {
            const Icon = level.icon;
            return (
              <div 
                key={index} 
                className="group bg-white rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ border: `1px solid ${level.color}20` }}
              >
                {/* Level Header */}
                <div 
                  className="p-5 text-center border-b"
                  style={{ backgroundColor: level.bgLight, borderColor: `${level.color}20` }}
                >
                  <span 
                    className="text-sm font-bold uppercase tracking-wide"
                    style={{ color: level.color }}
                  >
                    {level.levelName}
                  </span>
                </div>
                
                {/* Content */}
                <div className="p-6 text-center">
                  <div 
                    className="inline-flex p-3 rounded-xl mb-4 transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: level.bgLight }}
                  >
                    <Icon className="h-8 w-8" style={{ color: level.color }} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-800 mb-1">
                    {level.name}
                  </h3>
                  
                  <p className="text-xs font-medium text-gray-500 mb-4 uppercase tracking-wide">
                    {level.title}
                  </p>
                  
                  <div className="border-t pt-4 mt-2" style={{ borderColor: `${level.color}20` }}>
                    <p 
                      className="text-2xl font-bold mb-1"
                      style={{ color: level.color }}
                    >
                      {level.prize}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">
                      {level.candidates}
                    </p>
                  </div>
                  
                  <Link
                    href={`/prize-levels/${level.levelName.toLowerCase().replace(/ /g, '-')}`}
                    className="mt-5 w-full px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 inline-flex items-center justify-center gap-2 text-white hover:shadow-md group/btn"
                    style={{ backgroundColor: level.color }}
                  >
                    <span>View Details</span>
                    <span className="group-hover/btn:translate-x-1 transition-transform duration-300">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Banner */}
        <div className="bg-gray-50 rounded-3xl p-8 text-center border border-gray-100">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Total Prize Pool</p>
                <p className="text-2xl font-bold text-gray-800">₹11.65 CRORE+</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-gradient-to-b from-emerald-500 to-emerald-600 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Total Winners</p>
                <p className="text-2xl font-bold text-gray-800">636 Students</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-1 h-12 bg-gradient-to-b from-purple-500 to-purple-600 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500 font-medium">Registration Status</p>
                <p className="text-2xl font-bold text-emerald-600">Open Now 🔥</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-8 text-sm">
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-blue-200">
            <div className="w-3 h-3 rounded-full bg-blue-500"></div>
            <span className="text-gray-600 font-medium">Online Round</span>
          </div>
          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-purple-200">
            <div className="w-3 h-3 rounded-full bg-purple-500"></div>
            <span className="text-gray-600 font-medium">Offline Round</span>
          </div>
        </div>
      </div>
    </div>
  );
}