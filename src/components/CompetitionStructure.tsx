"use client";
import { Users, GraduationCap, ArrowRight, Trophy, Eye, Users2, CheckCircle, TrendingUp, Globe, Zap, Scale, Receipt, Heart, DollarSign, BookOpen } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

interface Rule {
  id: number;
  title: string;
  description: string;
  stats: { label: string; value: string }[];
  icon: any;
  color: string;
  bgColor: string;
}

export default function CompetitionStructure() {
  const [selectedRule, setSelectedRule] = useState<Rule | null>(null);

  const rules: Rule[] = [
    {
      id: 1,
      title: "Revolutionary Scholarship Format",
      description: "In the Scholarship National Cup you will win one label and one zero will increase in your account. No one has seen or heard such an interesting competition in the world. But only Padho India has been able to organize such an interesting competition.",
      stats: [
        { label: "views", value: "10K+" },
        { label: "participants", value: "5K+" }
      ],
      icon: Trophy,
      color: "text-amber-600",
      bgColor: "bg-amber-50"
    },
    {
      id: 2,
      title: "Equal Opportunity & Transparency",
      description: "If your child is a student of class one to class twelve, then in order to maintain the equality of examination, to keep transparency, and to give equal rights to all students, a teacher or guardian must sit with the student at the examination table, and how many levels of online examination You will be able to use also google master in that exam. Even too offline must sit the exam with that associate.",
      stats: [
        { label: "classes", value: "1-12" },
        { label: "mode", value: "Online/Offline" }
      ],
      icon: Scale,
      color: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 3,
      title: "Multiple Attempts Policy",
      description: "Students from any state can appear in this Scholarship National Cup Competition while the state in which the exam will be conducted is for the state. Can take the Exam not once but more than once To participate in the final. There will be no restrictions on anyone here.",
      stats: [
        { label: "attempts", value: "Unlimited" },
        { label: "states", value: "All India" }
      ],
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-50"
    },
    {
      id: 4,
      title: "Path to Millionaire",
      description: "In this competition there will be qualifying exam and two more levels 1) School / College Level and 2) Block Level online exam. If you can qualify these labels online, then all Two levels 1) District Level and 2) National Level will be offline, all the students who come to take the exam offline will be benefited. At least you will become a millionaire and a Crorepati will definitely be a multi-participant. Coming to take the exam offline means opening up his luck",
      stats: [
        { label: "prize", value: "₹1Cr+" },
        { label: "levels", value: "4 Levels" }
      ],
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      id: 5,
      title: "Universal Participation",
      description: "In this Competition students or public any person can take the exam. If the public champion in this test, then he can use the scholarship for his/her children to study abroad, and if his/her Children does not reach the appropriate place, then he/she will not get this scholarship. This scholarship will then be used for others poor brilliant students.",
      stats: [
        { label: "age", value: "All Ages" },
        { label: "benefit", value: "Study Abroad" }
      ],
      icon: Globe,
      color: "text-cyan-600",
      bgColor: "bg-cyan-50"
    },
    {
      id: 6,
      title: "Instant Rewards System",
      description: "This competition is full level Based competition, Online Exam winners of each level must get prize within minutes. If there is no level test then no candidate can claim for the next test. That is why those who are winning in each label are being awarded attractively ... as ordered by the authority of KK Padho India Company.",
      stats: [
        { label: "payout", value: "Instant" },
        { label: "type", value: "Level Based" }
      ],
      icon: Zap,
      color: "text-yellow-600",
      bgColor: "bg-yellow-50"
    },
    {
      id: 7,
      title: "Quota Based System",
      description: "The exam will be conducted as long as the quota limit of this exam is available, if the exam percentage decreases due to any reason then all clear will be distributed according to that percentage, otherwise no commitment will be accepted.",
      stats: [
        { label: "quota", value: "Limited" },
        { label: "fairness", value: "Proportional" }
      ],
      icon: Users2,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      id: 8,
      title: "Tax Compliant",
      description: "According to the government rules, all the prize money will be paid to the candidates after deducting the tax. In this case, the plea of any candidate will not be accepted in any way.",
      stats: [
        { label: "compliance", value: "100%" },
        { label: "legal", value: "Govt Approved" }
      ],
      icon: Receipt,
      color: "text-rose-600",
      bgColor: "bg-rose-50"
    },
    {
      id: 9,
      title: "Social Impact Initiative",
      description: "Half of the prize money available to all National Level candidates for this examination will be given to orphans Sick Children and destitute Children Those who will be used for education and food. In this case, all the recipients of the money can also search the details of the donors from our website",
      stats: [
        { label: "donation", value: "50%" },
        { label: "beneficiaries", value: "Orphans & Sick" }
      ],
      icon: Heart,
      color: "text-pink-600",
      bgColor: "bg-pink-50"
    },
    {
      id: 10,
      title: "Transparent Fee Structure",
      description: "The entry fee that is being taken in this competition is not for any betting or gambling, this little money is being taken for the traveling, lodging, fooding, online maintenance expenses of the students. No student can make any claim for payment of this amount, no person or guardian can make any kind of claim and if they do it will be completely ignored. No one can take legal aid in any form, every student is willing, healthy and able to pay this money. All students are committed to this. And whoever (KK PADHO INDIA) is accepting this money in India is completely legal.",
      stats: [
        { label: "purpose", value: "Expenses" },
        { label: "legal", value: "Fully Compliant" }
      ],
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50"
    }
  ];

  return (
    <div className="bg-gradient-to-b from-slate-50 to-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section with Gray-900 Box */}
        <div className="bg-gray-900 rounded-3xl p-12 mb-16 text-center shadow-xl">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full backdrop-blur-sm">
              <BookOpen className="h-4 w-4 text-yellow-400" />
              <span className="text-sm font-semibold text-white tracking-wide">SCHOLARSHIP RULES 2024</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              KK Padho India's
            </h2>
            
            <p className="text-2xl text-blue-300 font-medium">
              Global Scholarship Competition
            </p>
            
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Empowering dreams through education, support, and opportunity
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mt-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <GraduationCap className="h-4 w-4 text-blue-400" />
                <span className="text-sm text-gray-300">10+ Scholarship Rules</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Trophy className="h-4 w-4 text-yellow-400" />
                <span className="text-sm text-gray-300">Up to ₹1 Crore Prize</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full">
                <Globe className="h-4 w-4 text-purple-400" />
                <span className="text-sm text-gray-300">Pan India Participation</span>
              </div>
            </div>
          </div>
        </div>

        {/* Rules Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
          {rules.map((rule) => {
            const Icon = rule.icon;
            return (
              <div 
                key={rule.id}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${rule.bgColor}`}>
                        <Icon className={`h-5 w-5 ${rule.color}`} />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-slate-800">{rule.title}</h3>
                          <span className={`text-xs font-mono ${rule.color}`}>Rule #{rule.id}</span>
                        </div>
                        <p className="text-xs text-slate-400">• Updated 2024</p>
                      </div>
                    </div>
                    <span className="text-2xl font-bold text-slate-200">#{rule.id}</span>
                  </div>
                  
                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                    {rule.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-3 mb-4">
                    {rule.stats.map((stat, idx) => (
                      <div key={idx} className={`flex items-center gap-1.5 px-2 py-1 rounded-full ${rule.bgColor}`}>
                        <span className={`text-xs font-semibold ${rule.color}`}>{stat.value}</span>
                        <span className="text-xs text-slate-500">{stat.label}</span>
                      </div>
                    ))}
                    <div className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-green-50">
                      <CheckCircle className="h-3 w-3 text-green-600" />
                      <span className="text-xs text-green-600 font-medium">Verified Rule</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={() => setSelectedRule(rule)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Grand Finale Banner */}
        <div className="bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl p-6 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <Trophy className="h-8 w-8 text-white" />
            <span className="text-xl font-bold text-white">GRAND FINALE: National Champion Crowned</span>
            <ArrowRight className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>

      {/* Rule Details Modal */}
      {selectedRule && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8 shadow-2xl max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-3 rounded-xl ${selectedRule.bgColor}`}>
                  <selectedRule.icon className={`h-6 w-6 ${selectedRule.color}`} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-slate-800">{selectedRule.title}</h3>
                  <p className="text-sm text-slate-500">Rule #{selectedRule.id} • Updated 2024</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedRule(null)}
                className="text-slate-400 hover:text-slate-600 text-2xl"
              >
                ×
              </button>
            </div>
            
            <div className="border-t border-b border-slate-100 py-4 my-4">
              <p className="text-slate-700 leading-relaxed">
                {selectedRule.description}
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3 mb-6">
              {selectedRule.stats.map((stat, idx) => (
                <div key={idx} className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${selectedRule.bgColor}`}>
                  <span className={`text-sm font-bold ${selectedRule.color}`}>{stat.value}</span>
                  <span className="text-sm text-slate-600">{stat.label}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <span className="text-sm text-green-600 font-medium">Verified Rule</span>
              </div>
            </div>
            
            <button
              onClick={() => setSelectedRule(null)}
              className="w-full px-4 py-3 bg-slate-800 text-white rounded-xl hover:bg-slate-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}