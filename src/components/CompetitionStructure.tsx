import { Users, GraduationCap, ArrowRight, Trophy } from "lucide-react";

export default function CompetitionStructure() {
  return (
    <div className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-4">Competition Structure 2026</h2>
        <p className="text-center text-gray-600 mb-12">
          Dual Competition • Students vs Public – One Ultimate Challenge
        </p>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Students Track */}
          <div className="bg-blue-50 rounded-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <GraduationCap className="h-12 w-12 text-blue-600" />
            </div>
            <h3 className="text-2xl font-bold text-center mb-4">Student Path</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg text-center">
                <p className="font-semibold">Entry Point: Qualifying Exam</p>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <p>Level 1: School & College Level (Online)</p>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <p>Level 2: Block Level (Online)</p>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <p>Level 3: District Level (Offline)</p>
              </div>
              <div className="bg-yellow-100 p-4 rounded-lg text-center font-bold">
                <p>Level 4: National Level Championship</p>
              </div>
            </div>
          </div>
          
          {/* Public Track */}
          <div className="bg-purple-50 rounded-lg p-8">
            <div className="flex items-center justify-center mb-6">
              <Users className="h-12 w-12 text-purple-600" />
            </div>
            <h3 className="text-2xl font-bold text-center mb-4">Public Path</h3>
            <div className="space-y-4">
              <div className="bg-white p-4 rounded-lg text-center">
                <p className="font-semibold">Entry Point: Qualifying Exam</p>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <p>Level 1: School & College Level (Online)</p>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <p>Level 2: Block Level (Online)</p>
              </div>
              <div className="bg-white p-4 rounded-lg text-center">
                <p>Level 3: District Level (Offline)</p>
              </div>
              <div className="bg-yellow-100 p-4 rounded-lg text-center font-bold">
                <p>Level 4: National Level Championship</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-8 py-4 rounded-full">
            <Trophy className="h-8 w-8" />
            <span className="text-xl font-bold">GRAND FINALE: National Champion Crowned</span>
            <ArrowRight className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  );
}