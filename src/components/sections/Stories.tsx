export default function StoriesSection() {
  const stories = [
    {
      author: "Sarah Chen",
      date: "March 2024",
      title: "My First Snow Sculpture",
      excerpt: "I never thought I could create something beautiful from snow until I attended the Snow Fairies workshop...",
      image: "🎿"
    },
    {
      author: "Mike Johnson",
      date: "February 2024",
      title: "Community Through Winter",
      excerpt: "The winter festival brought our neighborhood together in ways we never imagined possible...",
      image: "🏔️"
    },
    {
      author: "Emma Williams",
      date: "January 2024",
      title: "Finding Magic in Winter",
      excerpt: "As someone who used to dread winter, Snow Fairies completely changed my perspective on the season...",
      image: "✨"
    }
  ];

  return (
    <section id="stories" className="min-h-screen flex items-center justify-center bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 text-center">Stories from Our Community</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((story, index) => (
            <article key={index} className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-32 bg-gradient-to-br from-blue-300 to-purple-300 flex items-center justify-center text-5xl">
                {story.image}
              </div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">{story.date}</div>
                <h3 className="text-xl font-bold mb-3">{story.title}</h3>
                <p className="text-gray-600 mb-4">{story.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">By {story.author}</span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    Read More →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}