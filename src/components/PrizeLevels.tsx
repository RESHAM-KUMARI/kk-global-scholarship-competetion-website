import { Trophy, Star, Medal, Crown, LucideIcon } from "lucide-react";

interface Level {
  levelName: string;
  name: string;
  title: string;
  prize: string;
  candidates: string;
  icon: LucideIcon;
  color: string;
  bgColor: string;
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
      color: "text-amber-600",
      bgColor: "bg-amber-50",
    },
    {
      levelName: "Block Level",
      name: "Block Level",
      title: "Online Round",
      prize: "₹1,00,000",
      candidates: "50,000+ Candidates",
      icon: Star,
      color: "text-sky-600",
      bgColor: "bg-sky-50",
    },
    {
      levelName: "District Level",
      name: "District Level",
      title: "Offline Round",
      prize: "₹5,00,000",
      candidates: "10,000+ Candidates",
      icon: Medal,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      levelName: "Final Level",
      name: "Final Level",
      title: "National Level (Offline)",
      prize: "₹1,00,00,000",
      candidates: "636 Candidates",
      icon: Crown,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ];

  return (
    <div className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gray-50 px-4 py-2 rounded-full mb-6">
            <span className="text-sm font-medium text-gray-600">💰 PRIZE PARADISE</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 tracking-tight">
            KK Padho India's National Cup
          </h2>
          
          <p className="text-2xl md:text-3xl font-semibold text-gray-800 mb-3">
            636 Candidates Will Become Crorepatis
          </p>
          
          <div className="w-20 h-0.5 bg-gray-300 mx-auto mt-6"></div>
          
          <p className="text-gray-500 mt-6 text-lg">
            Level Wise Prize List
          </p>
        </div>

        {/* Levels Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {levels.map((level, index) => {
            const Icon = level.icon;
            return (
              <div 
                key={index} 
                className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300"
              >
                {/* Level Header */}
                <div className={`${level.bgColor} p-4 text-center border-b border-gray-100`}>
                  <span className={`text-sm font-semibold ${level.color}`}>
                    {level.levelName}
                  </span>
                </div>
                
                {/* Content */}
                <div className="p-6 text-center">
                  <div className={`inline-flex p-3 rounded-full ${level.bgColor} mb-4`}>
                    <Icon className={`h-8 w-8 ${level.color}`} />
                  </div>
                  
                  <h3 className="text-lg font-bold text-gray-900 mb-1">
                    {level.name}
                  </h3>
                  
                  <p className="text-sm text-gray-500 mb-4">
                    {level.title}
                  </p>
                  
                  <div className="border-t border-gray-100 pt-4 mt-2">
                    <p className="text-2xl font-bold text-gray-900 mb-1">
                      {level.prize}
                    </p>
                    <p className="text-xs text-gray-400">
                      {level.candidates}
                    </p>
                  </div>
                  
                  <button className="mt-5 w-full px-4 py-2 bg-gray-50 hover:bg-gray-100 text-gray-700 text-sm font-medium rounded-xl transition-colors">
                    View Details →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Banner */}
        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-2 h-12 bg-gray-300 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500">Total Prize Pool</p>
                <p className="text-2xl font-bold text-gray-900">₹11.65 CRORE+</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-2 h-12 bg-gray-300 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500">Total Winners</p>
                <p className="text-2xl font-bold text-gray-900">636</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="w-2 h-12 bg-gray-300 rounded-full"></div>
              <div className="text-left">
                <p className="text-sm text-gray-500">Registration</p>
                <p className="text-2xl font-bold text-gray-900">Open Now</p>
              </div>
            </div>
          </div>
        </div>

        {/* Mode Legend */}
        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-amber-500"></div>
            <span className="text-gray-600">Online Round</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
            <span className="text-gray-600">Offline Round</span>
          </div>
        </div>
      </div>
    </div>
  );
}