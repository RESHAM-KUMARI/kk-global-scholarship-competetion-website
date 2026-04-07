// app/events/page.tsx
export default function Events() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <div className="text-center">
          {/* Video Section */}
          <div className="max-w-2xl mx-auto">
            <video 
              className="w-full rounded-lg shadow-lg"
              controls
              autoPlay
              muted
              loop
            >
              <source src="/videos/events.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          <p className="text-lg text-gray-500 mt-6">
            Stay tuned for updates!
          </p>
        </div>
      </div>
    </div>
  );
}