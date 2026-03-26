"use client";

export default function HomeSection() {
  const scrollToJoin = () => {
    const element = document.getElementById("contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-200 via-sky-100 to-blue-50 pt-16">
      <div className="text-center px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
          Empowering Women in Snowsports
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-10 leading-relaxed">
          Building an inclusive community where women thrive in skiing, snowboarding, and winter adventures through confidence, skill, and shared experiences on the mountain
        </p>
        <button 
          onClick={scrollToJoin}
          className="bg-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
        >
          Join Our Community
        </button>
      </div>
    </section>
  );
}