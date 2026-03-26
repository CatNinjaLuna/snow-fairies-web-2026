export default function WhatWeDoSection() {
  const services = [
    {
      title: "Build Confidence",
      description: "Creating a supportive environment where women can push their boundaries, overcome fears, and discover their strength on the slopes—at any skill level.",
      icon: "💪"
    },
    {
      title: "Develop Skills",
      description: "Offering coaching, clinics, and mentorship opportunities to help women progress in skiing, snowboarding, and all winter sports activities.",
      icon: "⛷️"
    },
    {
      title: "Foster Connection",
      description: "Building an inclusive community through group outings, events, and shared mountain experiences that create lasting friendships and support networks.",
      icon: "🤝"
    }
  ];

  return (
    <section id="what-we-do" className="min-h-screen flex items-center justify-center bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">What We Do</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}