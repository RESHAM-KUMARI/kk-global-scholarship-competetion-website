// app/about/page.tsx
import Image from 'next/image';

export default function About() {
  // List of directors with their image paths and names
  const directors = [
    { name: "Bholanath De", image: "/images/directors/bholanath-de.png", role: "Director of Operations", color: "from-blue-600 to-blue-500", hoverColor: "hover:from-blue-50 hover:border-blue-200", textColor: "text-blue-600" },
    { name: "Bipul Mondal", image: "/images/directors/bipul-mondal.png", role: "Director of Finance", color: "from-emerald-600 to-emerald-500", hoverColor: "hover:from-emerald-50 hover:border-emerald-200", textColor: "text-emerald-600" },
    { name: "Afsasur Rahaman Sardar", image: "/images/directors/afsasur-rahaman-sardar.png", role: "Director of Academics", color: "from-purple-600 to-purple-500", hoverColor: "hover:from-purple-50 hover:border-purple-200", textColor: "text-purple-600" },
    { name: "Anirban Saha", image: "/images/directors/anirban-saha.png", role: "Technical Director", color: "from-rose-600 to-rose-500", hoverColor: "hover:from-rose-50 hover:border-rose-200", textColor: "text-rose-600" },
    { name: "Pradip Kumar Goswami", image: "/images/directors/pradip-kumar-goswami.png", role: "Director of Outreach", color: "from-amber-600 to-amber-500", hoverColor: "hover:from-amber-50 hover:border-amber-200", textColor: "text-amber-600" },
    { name: "Jaggu Sahani", image: "/images/directors/jaggu-sahani.png", role: "Director of Student Affairs", color: "from-cyan-600 to-cyan-500", hoverColor: "hover:from-cyan-50 hover:border-cyan-200", textColor: "text-cyan-600" },
    { name: "Kiran Mondal", image: "/images/directors/kiran-mondal.png", role: "Director of Development", color: "from-indigo-600 to-indigo-500", hoverColor: "hover:from-indigo-50 hover:border-indigo-200", textColor: "text-indigo-600" },
  ];

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <div className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">About Padho India</h1>
          <p className="text-xl text-center max-w-3xl mx-auto text-gray-300">
            Empowering dreams through education, support, and opportunity
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-5xl">
        
        {/* Main Description */}
        <div className="mb-12">
          <p className="text-gray-700 leading-relaxed mb-4">
            <span className="text-emerald-600 font-semibold">Padho India</span> is a revolutionary educational initiative committed to making quality education accessible to every child, regardless of their financial background. Our mission is to empower students with free online tuition, ensuring that financial constraints do not hinder their learning journey.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            We believe that education is the key to unlocking a brighter future. Through Padho India, we offer free online classes covering all subjects for students from Class 5 to 12. Our platform provides comprehensive learning resources, including live interactive sessions, practical classes, and expert guidance to help students excel academically.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            At Padho India, we understand the aspirations of parents who dream of seeing their children become successful professionals in fields like IT, engineering, and medicine. To support these dreams, we provide free training programs in engineering, software development, and other in-demand sectors. Our goal is to bridge the gap between talent and opportunity by offering accessible and high-quality education.
          </p>
          <p className="text-gray-600 leading-relaxed mb-4">
            In addition to empowering students, Padho India also supports junior advocates by arranging financial assistance. This helps them remain dedicated to their legal profession without being burdened by financial struggles.
          </p>
          <div className="bg-gray-50 border-l-4 border-emerald-500 pl-4 py-3 my-4 rounded-r">
            <p className="text-gray-700 leading-relaxed italic">
              Padho India is not just an educational platform—it is a movement dedicated to building a stronger, smarter, and brighter nation by ensuring that every child has the opportunity to learn, grow, and succeed.
            </p>
          </div>
          <p className="text-emerald-700 leading-relaxed mt-4 font-medium">
            চলুন আমরা এবং আপনারা মিলে সেই সমস্ত ফুটফুটে বাচ্চাদের ভবিষ্যৎ গড়ে তুলি, যারা আমাদের দেশের সম্পদ. আমাদের দেশের স্তম্ভ এবং আমাদের দেশের ভবিষ্যৎ.
          </p>
        </div>

        {/* Vision Section */}
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-emerald-500 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-800">Our Vision</h2>
          </div>
          <ul className="space-y-3 text-gray-600 ml-4">
            <li><span className="text-emerald-600 font-bold">◆</span> <strong className="text-gray-800">Equal education for all:</strong> We envision a future where every child, regardless of their socioeconomic background, has access to quality education that empowers them to build a brighter future.</li>
            <li><span className="text-emerald-600 font-bold">◆</span> <strong className="text-gray-800">Bridging the digital divide:</strong> By integrating technology into learning, we aim to connect students in rural and underserved areas with global educational resources.</li>
            <li><span className="text-emerald-600 font-bold">◆</span> <strong className="text-gray-800">Promoting lifelong learning:</strong> Our goal is to cultivate a culture of continuous learning, equipping students with the skills needed to thrive in a rapidly evolving world.</li>
          </ul>
        </div>

        {/* Mission Section */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1 h-6 bg-emerald-500 rounded-full"></div>
            <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
          </div>
          <ul className="space-y-3 text-gray-600 ml-4">
            <li><span className="text-emerald-600 font-bold">◆</span> <strong className="text-gray-800">Providing scholarships:</strong> We offer fully-funded scholarships to students from economically disadvantaged backgrounds, ensuring they have the resources to pursue their education without barriers.</li>
            <li><span className="text-emerald-600 font-bold">◆</span> <strong className="text-gray-800">Empowering through mentorship:</strong> Our mentorship programs connect students with industry experts, guiding them through career planning and skill development.</li>
            <li><span className="text-emerald-600 font-bold">◆</span> <strong className="text-gray-800">Enhancing digital literacy:</strong> We equip students with essential digital skills to thrive in the modern workforce, closing the gap between education and employment.</li>
          </ul>
        </div>

        {/* Chairman's Desk */}
        <div className="mb-12 bg-gray-50 rounded-lg p-6 border border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">From the Chairman's Desk</h2>
          <div className="w-16 h-0.5 bg-emerald-500 mx-auto mb-4"></div>
          
          <div className="text-center mb-5">
            <span className="inline-block bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm font-medium">
              🏆 Bharat Gaurav Award & Rashtriya Vikas Ratan Award
            </span>
            <p className="text-gray-500 text-xs mt-2">Achieved on 23rd August 2012 from Indian Achievers Forum, New Delhi</p>
          </div>
          
          <p className="text-gray-700 leading-relaxed mb-3">
            Our Honourable Founder, Chairman, CEO Cum Managing Director <strong className="text-emerald-700">Mr. Md. K. Khan Sir</strong> is the proud recipient of the Bharat Gaurav Award and Rashtriya Vikas Ratan Award, achieved on 23rd August 2012 from the Indian Achievers Forum, New Delhi.
          </p>
          <p className="text-gray-600 leading-relaxed mb-3">
            He is a great achiever and a relentless force working towards propelling India into the forefront of the 21st Century. An ICON, a visionary, and a true leader, Mr. Khan has the unique capability to think out of the box.
          </p>
          <p className="text-gray-600 leading-relaxed">
            With immense knowledge and experience across almost every field of life, he consistently delivers outstanding results. His brilliant mind and high IQ empower him to complete any project efficiently within a remarkably short span of time.
          </p>
          <div className="mt-4 pt-3 border-t border-gray-200 text-right">
            <p className="text-emerald-700 font-medium">— Md. K. Khan</p>
            <p className="text-gray-400 text-sm">Founder, Chairman, CEO & Managing Director</p>
          </div>
        </div>

        {/* Board of Directors */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2 text-center">Board of Directors</h2>
          <div className="w-16 h-0.5 bg-emerald-500 mx-auto mb-3"></div>
          <p className="text-gray-500 text-center mb-8">Our esteemed leadership team driving the mission forward</p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {directors.map((director, index) => (
              <div 
                key={index} 
                className={`group text-center bg-gradient-to-br ${director.hoverColor} rounded-xl p-5 transition-all duration-300 border border-gray-100 hover:shadow-lg hover:-translate-y-1 cursor-pointer`}
              >
                <div className={`w-28 h-28 mx-auto relative rounded-full overflow-hidden bg-gradient-to-br ${director.color} p-0.5 mb-4`}>
                  <div className="w-full h-full rounded-full overflow-hidden bg-white">
                    <Image
                      src={director.image}
                      alt={director.name}
                      width={112}
                      height={112}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className={`font-bold text-gray-800 group-hover:${director.textColor} transition-colors text-lg`}>
                  {director.name}
                </h3>
                <p className={`text-sm ${director.textColor} font-medium mt-1`}>{director.role}</p>
                <div className="flex justify-center gap-1 mt-3">
                  <div className={`w-1.5 h-1.5 rounded-full ${director.textColor.replace('text-', 'bg-')} opacity-60`}></div>
                  <div className={`w-1.5 h-1.5 rounded-full ${director.textColor.replace('text-', 'bg-')} opacity-40`}></div>
                  <div className={`w-1.5 h-1.5 rounded-full ${director.textColor.replace('text-', 'bg-')} opacity-20`}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}