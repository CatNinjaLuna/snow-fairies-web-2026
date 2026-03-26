export default function ContactSection() {
  return (
    <section id="contact" className="min-h-screen flex items-center justify-center bg-gradient-to-b from-sky-200 via-sky-100 to-blue-50 text-gray-900 py-20">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center text-gray-900">Join Our Community</h2>
        <p className="text-xl text-gray-700 text-center mb-16 max-w-3xl mx-auto">
          Ready to hit the slopes with an amazing group of women? Whether you're a beginner or experienced rider, we'd love to have you join Snow Fairies!
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="mb-4">
              <span className="text-4xl">✉️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Email</h3>
            <a href="mailto:info@snowfairies.org" className="text-blue-600 hover:text-blue-700 transition-colors">
              info@snowfairies.org
            </a>
          </div>
          
          <div className="text-center">
            <div className="mb-4">
              <span className="text-4xl">📍</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Location</h3>
            <p className="text-gray-700">
              Seattle, Washington<br />
              Pacific Northwest Mountains
            </p>
          </div>
          
          <div className="text-center">
            <div className="mb-4">
              <span className="text-4xl">📱</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Get Updates</h3>
            <p className="text-gray-700">
              Follow us on social media<br />
              for events & trips
            </p>
          </div>
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-gray-600">© 2024 Snow Fairies. All rights reserved.</p>
          <p className="text-sm text-gray-500 mt-2">Making winter magical, one snowflake at a time ❄️</p>
        </div>
      </div>
    </section>
  );
}