import { CheckCircle, ArrowRight } from "lucide-react";
import Link from "next/link";

interface Rule {
  title: string;
  description: string;
  details: string;
}

export default function RulesSection() {  // Removed : JSX.Element
  const rules: Rule[] = [
    {
      title: "Equal Opportunity & Transparency",
      description: "If your child is a student of class one to class twelve, then in order to maintain the equality of examination...",
      details: "classes: 1-12 • mode: Online/Offline"
    },
    {
      title: "Multiple Attempts Policy",
      description: "Students from any state can appear in this Scholarship National Cup Competition...",
      details: "attempts: Unlimited • states: All India"
    },
    {
      title: "Path to Millionaire",
      description: "In this competition there will be qualifying exam and two more levels...",
      details: "prize: ₹1Cr+ • levels: 4 Levels"
    },
    {
      title: "Universal Participation",
      description: "In this Competition students or public any person can take the exam...",
      details: "age: All Ages • benefit: Study Abroad"
    },
    {
      title: "Instant Rewards System",
      description: "This competition is full level Based competition, Online Exam winners of each level must get prize within minutes...",
      details: "payout: Instant • type: Level Based"
    }
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">Scholarship Program 2024</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {rules.map((rule, idx) => (
            <div key={idx} className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">#{idx + 1} {rule.title}</h3>
                  <p className="text-gray-600 mb-3">{rule.description}</p>
                  <p className="text-sm text-gray-500 mb-3">{rule.details}</p>
                  <Link href="/scholarship-rules" className="text-blue-600 hover:text-blue-800 inline-flex items-center">
                    Learn More
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}