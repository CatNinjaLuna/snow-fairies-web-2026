export default function EventsSection() {
  const events = [
    {
      date: "December 15, 2024",
      title: "Winter Solstice Festival",
      time: "6:00 PM - 10:00 PM",
      location: "Central Park",
      description: "Join us for a magical evening celebrating the longest night of the year"
    },
    {
      date: "January 5, 2025",
      title: "Snow Sculpture Competition",
      time: "10:00 AM - 4:00 PM", 
      location: "Mountain Resort",
      description: "Annual competition showcasing the best snow artists"
    },
    {
      date: "February 14, 2025",
      title: "Valentine's Ice Skating",
      time: "5:00 PM - 9:00 PM",
      location: "City Ice Rink",
      description: "Romantic evening on ice with hot chocolate and music"
    }
  ];

  return (
    <section id="events" className="min-h-screen flex items-center justify-center bg-white py-20">
      <div className="max-w-5xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">Upcoming Events</h2>
        <div className="space-y-6">
          {events.map((event, index) => (
            <div key={index} className="bg-gray-50 rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                <div className="flex-1">
                  <div className="text-blue-600 font-semibold mb-2">{event.date}</div>
                  <h3 className="text-2xl font-bold mb-2">{event.title}</h3>
                  <p className="text-gray-600 mb-2">{event.description}</p>
                  <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-500">
                    <span className="flex items-center">
                      <span className="mr-2">🕐</span> {event.time}
                    </span>
                    <span className="flex items-center">
                      <span className="mr-2">📍</span> {event.location}
                    </span>
                  </div>
                </div>
                <button className="mt-4 md:mt-0 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors">
                  Register
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}