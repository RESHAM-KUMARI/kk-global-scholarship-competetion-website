import { Trophy, Star, Medal, Crown, LucideIcon } from "lucide-react";

interface Level {
  level: number;
  name: string;
  title: string;
  prize: string;
  candidates: string;
  icon: LucideIcon;
  color: string;
}

export default function PrizeLevels() {  // Removed : JSX.Element
  const levels: Level[] = [
    {
      level: 1,
      name: "Champion's Glory",
      title: "School & College Level",
      prize: "₹1,00,000",
      candidates: "1,93,821 Candidates",
      icon: Trophy,
      color: "text-yellow-500",
    },
    {
      level: 2,
      name: "Rising Star",
      title: "Block Level Championship",
      prize: "₹2,00,000",
      candidates: "10,971 Candidates",
      icon: Star,
      color: "text-blue-500",
    },
    {
      level: 3,
      name: "Future Icon",
      title: "District Level Battle",
      prize: "₹10,00,000",
      candidates: "9,039 Candidates",
      icon: Medal,
      color: "text-green-500",
    },
    {
      level: 4,
      name: "Ultimate Champion",
      title: "State Level Showdown",
      prize: "₹1,00,00,000",
      candidates: "1,900 Candidates",
      icon: Crown,
      color: "text-purple-500",
    },
  ];

  return (
    <div className="py-16 bg-gradient-to-br from-yellow-50 to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Prize Paradise</h2>
        <p className="text-center text-gray-600 mb-12">Level Up & Win Big</p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {levels.map((level) => {
            const Icon = level.icon;
            return (
              <div key={level.level} className="bg-white rounded-lg shadow-xl overflow-hidden transform hover:scale-105 transition-transform">
                <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
                  <h3 className="text-2xl font-bold">Level {level.level}</h3>
                </div>
                <div className="p-6 text-center">
                  <Icon className={`h-12 w-12 ${level.color} mx-auto mb-3`} />
                  <h4 className="text-xl font-bold mb-2">{level.name}</h4>
                  <p className="text-gray-600 text-sm mb-3">{level.title}</p>
                  <p className="text-2xl font-bold text-green-600 mb-2">{level.prize}</p>
                  <p className="text-gray-500 text-sm">{level.candidates}</p>
                  <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
                    View Prize Details
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}