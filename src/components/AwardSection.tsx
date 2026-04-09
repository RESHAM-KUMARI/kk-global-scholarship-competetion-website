"use client";
import { HelpCircle, List, Users, Award, Trophy, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AwardSection() {
  const awardItems = [
    {
      href: "/award-section/demo-question",
      icon: HelpCircle,
      title: "Demo Question",
      description: "Try sample questions before the real test",
      gradient: "from-blue-500 to-cyan-500",
      bgLight: "bg-blue-50",
      iconColor: "text-blue-600"
    },
    {
      href: "/award-section/prize-list",
      icon: List,
      title: "All Prize List",
      description: "Complete prize details for all winners",
      gradient: "from-emerald-500 to-teal-500",
      bgLight: "bg-emerald-50",
      iconColor: "text-emerald-600"
    },
    {
      href: "/award-section/competition-system",
      icon: Users,
      title: "Competition System",
      description: "How the competition works",
      gradient: "from-purple-500 to-pink-500",
      bgLight: "bg-purple-50",
      iconColor: "text-purple-600"
    },
    {
      href: "/award-section/state-benefits",
      icon: Award,
      title: "State Level Benefits",
      description: "Benefits for state level candidates",
      gradient: "from-indigo-500 to-blue-500",
      bgLight: "bg-indigo-50",
      iconColor: "text-indigo-600"
    }
  ];

  return (
    <div className="bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-sm mb-6 border border-blue-100">
            <Trophy className="h-4 w-4 text-amber-500" />
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              RECOGNITION
            </span>
            <Sparkles className="h-3 w-3 text-purple-500" />
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              GLOBAL COMPETITION FOR SCHOLARSHIP 
            </span>
          </h1>
          
          <p className="text-2xl text-green-600">
            Recognition by Govt. of India
          </p>
          
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Award Cards Grid */}
        <div className="max-w-3xl mx-auto">
          <div className="space-y-5">
            {awardItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link href={item.href} key={idx} className="block group">
                  <div className={`${item.bgLight} rounded-2xl p-6 hover:shadow-xl transition-all duration-300 cursor-pointer border border-transparent hover:border-${item.iconColor.split('-')[1]}-200 group-hover:scale-[1.02]`}>
                    <div className="flex items-center gap-5">
                      <div className={`bg-white p-3 rounded-xl shadow-md group-hover:scale-110 transition-transform duration-300`}>
                        <Icon className={`h-8 w-8 ${item.iconColor}`} />
                      </div>
                      <div className="flex-1">
                        <h3 className={`text-xl font-bold text-gray-800 group-hover:${item.iconColor} transition-colors duration-300`}>
                          {item.title}
                        </h3>
                        <p className="text-gray-500 text-sm mt-1">{item.description}</p>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <div className={`w-8 h-8 rounded-full ${item.bgLight} flex items-center justify-center`}>
                          <span className={`${item.iconColor} text-lg`}>→</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-12">
          <p className="text-sm text-gray-500">
            ⚡ All prizes are subject to government regulations and tax deductions
          </p>
        </div>
      </div>
    </div>
  );
}