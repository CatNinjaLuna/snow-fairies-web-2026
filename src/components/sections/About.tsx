export default function AboutSection() {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">About Snow Fairies</h2>
        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
          We are a Seattle-based nonprofit dedicated to empowering women to explore and thrive in snowsports. 
          Our mission is to build an inclusive community that supports women in skiing, snowboarding, and other 
          winter adventures—helping them gain confidence, skill, and connection through shared experiences on the mountain.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <div className="text-4xl mb-4">🎿</div>
            <h3 className="text-xl font-semibold mb-2">Skiing & Snowboarding</h3>
            <p className="text-gray-600">Expert instruction and group rides for all skill levels</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <div className="text-4xl mb-4">🏔️</div>
            <h3 className="text-xl font-semibold mb-2">Mountain Adventures</h3>
            <p className="text-gray-600">Explore the best terrain in the Pacific Northwest</p>
          </div>
          <div className="p-6 bg-white rounded-lg shadow-sm">
            <div className="text-4xl mb-4">👯‍♀️</div>
            <h3 className="text-xl font-semibold mb-2">Women's Community</h3>
            <p className="text-gray-600">Connect with amazing women who share your passion</p>
          </div>
        </div>
      </div>
    </section>
  );
}