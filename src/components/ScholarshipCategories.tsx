interface Category {
  name: string;
  price: string;
  color: string;
}

export default function ScholarshipCategories() {  // Removed : JSX.Element
  const categories: Category[] = [
    { name: "First Category", price: "₹321/-", color: "bg-blue-500" },
    { name: "Second Category", price: "₹421/-", color: "bg-green-500" },
    { name: "Third Category", price: "₹521/-", color: "bg-purple-500" },
  ];

  return (
    <div className="bg-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center mb-12">
          <span className="text-blue-600">KK PADHO INDIA</span> SCHOLARSHIP
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className={`${cat.color} p-4 text-white text-center`}>
                <h3 className="text-2xl font-bold">{cat.name}</h3>
              </div>
              <div className="p-6 text-center">
                <p className="text-3xl font-bold text-gray-800 mb-4">{cat.price}</p>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  Register Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}