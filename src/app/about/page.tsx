// app/about/page.tsx
import Image from 'next/image';

export default function About() {
  // List of directors with their image paths and names
  const directors = [
    { name: "Bholanath De", image: "/images/directors/bholanath-de.png" },
    { name: "Bipul Mondal", image: "/images/directors/bipul-mondal.png" },
    { name: "Afsasur Rahaman Sardar", image: "/images/directors/afsasur-rahaman-sardar.png" },
    { name: "Anirban Saha", image: "/images/directors/anirban-saha.png" },
    { name: "Pradip Kumar Goswami", image: "/images/directors/pradip-kumar-goswami.png" },
    { name: "Jaggu Sahani", image: "/images/directors/jaggu-sahani.png" },
    { name: "Kiran Mondal", image: "/images/directors/kiran-mondal.png" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="bg-blue-600 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-4">About Padho India</h1>
          <p className="text-xl text-center max-w-3xl mx-auto opacity-90">
            Empowering dreams through education, support, and opportunity
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Main Description */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <p className="text-gray-700 leading-relaxed mb-4">
            Padho India is a revolutionary educational initiative committed to making quality education accessible to every child, regardless of their financial background. Our mission is to empower students with free online tuition, ensuring that financial constraints do not hinder their learning journey.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            We believe that education is the key to unlocking a brighter future. Through Padho India, we offer free online classes covering all subjects for students from Class 5 to 12. Our platform provides comprehensive learning resources, including live interactive sessions, practical classes, and expert guidance to help students excel academically.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            At Padho India, we understand the aspirations of parents who dream of seeing their children become successful professionals in fields like IT, engineering, and medicine. To support these dreams, we provide free training programs in engineering, software development, and other in-demand sectors. Our goal is to bridge the gap between talent and opportunity by offering accessible and high-quality education.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In addition to empowering students, Padho India also supports junior advocates by arranging financial assistance. This helps them remain dedicated to their legal profession without being burdened by financial struggles.
          </p>
          <p className="text-gray-700 leading-relaxed italic border-l-4 border-blue-500 pl-4 py-2 bg-blue-50">
            Padho India is not just an educational platform—it is a movement dedicated to building a stronger, smarter, and brighter nation by ensuring that every child has the opportunity to learn, grow, and succeed.
          </p>
          <p className="text-gray-700 leading-relaxed mt-4 font-medium text-blue-800">
            চলুন আমরা এবং আপনারা মিলে সেই সমস্ত ফুটফুটে বাচ্চাদের ভবিষ্যৎ গড়ে তুলি, যারা আমাদের দেশের সম্পদ. আমাদের দেশের স্তম্ভ এবং আমাদের দেশের ভবিষ্যৎ.
          </p>
        </div>

        {/* Vision & Mission Section */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Our Vision</h2>
            <ul className="space-y-3 text-gray-700">
              <li>✓ <strong>Equal education for all:</strong> We envision a future where every child, regardless of their socioeconomic background, has access to quality education that empowers them to build a brighter future.</li>
              <li>✓ <strong>Bridging the digital divide:</strong> By integrating technology into learning, we aim to connect students in rural and underserved areas with global educational resources.</li>
              <li>✓ <strong>Promoting lifelong learning:</strong> Our goal is to cultivate a culture of continuous learning, equipping students with the skills needed to thrive in a rapidly evolving world.</li>
            </ul>
          </div>
          <div className="bg-white rounded-lg shadow-sm p-6">
            <h2 className="text-2xl font-bold text-blue-700 mb-4">Our Mission</h2>
            <ul className="space-y-3 text-gray-700">
              <li>✓ <strong>Providing scholarships:</strong> We offer fully-funded scholarships to students from economically disadvantaged backgrounds, ensuring they have the resources to pursue their education without barriers.</li>
              <li>✓ <strong>Empowering through mentorship:</strong> Our mentorship programs connect students with industry experts, guiding them through career planning and skill development.</li>
              <li>✓ <strong>Enhancing digital literacy:</strong> We equip students with essential digital skills to thrive in the modern workforce, closing the gap between education and employment.</li>
            </ul>
          </div>
        </div>

        {/* Chairman's Desk */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">From the Chairman's Desk</h2>
          <div className="border-t-2 border-blue-200 w-24 mx-auto mb-6"></div>
          <div className="text-center mb-4">
            <div className="inline-block bg-blue-100 rounded-full p-2 px-4 mb-3">
              <span className="text-blue-700 font-semibold">🏆 Bharat Gaurav Award & Rashtriya Vikas Ratan Award (23rd August 2012)</span>
            </div>
          </div>
          <p className="text-gray-700 leading-relaxed mb-3">
            Our Honourable Founder, Chairman, CEO Cum Managing Director <strong>Mr. Md. K. Khan Sir</strong> is the proud recipient of the Bharat Gaurav Award and Rashtriya Vikas Ratan Award, achieved on 23rd August 2012 from the Indian Achievers Forum, New Delhi.
          </p>
          <p className="text-gray-700 leading-relaxed mb-3">
            He is a great achiever and a relentless force working towards propelling India into the forefront of the 21st Century. An ICON, a visionary, and a true leader, Mr. Khan has the unique capability to think out of the box.
          </p>
          <p className="text-gray-700 leading-relaxed">
            With immense knowledge and experience across almost every field of life, he consistently delivers outstanding results. His brilliant mind and high IQ empower him to complete any project efficiently within a remarkably short span of time.
          </p>
          <div className="mt-4 text-right italic text-gray-600">
            — Md. K. Khan
          </div>
        </div>

        {/* Board of Directors */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <h2 className="text-2xl font-bold text-blue-700 mb-4 text-center">Board of Directors</h2>
          <div className="border-t-2 border-blue-200 w-24 mx-auto mb-8"></div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {directors.map((director, index) => (
              <div key={index} className="text-center">
                <div className="bg-gray-100 rounded-lg p-4 mb-2 flex justify-center">
                  <div className="w-32 h-32 relative rounded-full overflow-hidden bg-gray-200">
                    <Image
                      src={director.image}
                      alt={director.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
                <h3 className="font-semibold text-gray-800">{director.name}</h3>
                <p className="text-sm text-gray-500">Director</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}