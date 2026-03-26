"use client";

import { useState } from "react";
import DonateModal from "@/components/DonateModal";

export default function JoinSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [donateModalOpen, setDonateModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <>
      <section id="join" className="min-h-screen flex items-center justify-center bg-white py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 text-center">Join the Snow Fairies Community</h2>
          <p className="text-xl text-gray-600 mb-12 text-center max-w-3xl mx-auto">
            Be part of something magical. Join us in creating winter wonder!
          </p>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Join Section */}
            <div className="bg-gray-50 rounded-2xl shadow-xl p-8">
              <div className="text-center mb-6">
                <span className="text-4xl mb-3 block">🎿</span>
                <h3 className="text-2xl font-semibold">Become a Member</h3>
                <p className="text-gray-600 mt-2">Join our community and hit the slopes with amazing women!</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
                
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Join Now
                </button>
                
                {submitted && (
                  <p className="text-green-600 font-medium text-center">
                    Thank you for joining! We'll be in touch soon.
                  </p>
                )}
              </form>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <h4 className="font-semibold mb-3">Member Benefits:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Access to all group events and trips
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Discounted lessons and workshops
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Community support and mentorship
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-600 mr-2">✓</span>
                    Gear swaps and equipment advice
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Donate Section */}
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl shadow-xl p-8">
              <div className="text-center mb-6">
                <span className="text-4xl mb-3 block">💝</span>
                <h3 className="text-2xl font-semibold">Support Our Mission</h3>
                <p className="text-gray-600 mt-2">Help us empower more women on the mountain!</p>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-700">
                  Your donation helps us provide scholarships, organize free workshops, and make 
                  snowsports accessible to women from all backgrounds.
                </p>
                
                <button
                  onClick={() => setDonateModalOpen(true)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-[1.02]"
                >
                  Make a Donation
                </button>
                
                <div className="bg-white/70 rounded-lg p-4 mt-6">
                  <h4 className="font-semibold mb-3">Your Impact:</h4>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">$5</span>
                      Provides a day pass discount for one woman
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">$50</span>
                      Sponsors a beginner's workshop spot
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">$100</span>
                      Covers equipment rental for a first-timer
                    </li>
                    <li className="flex items-start">
                      <span className="font-semibold mr-2">$500</span>
                      Funds a full season scholarship
                    </li>
                  </ul>
                </div>
                
                <p className="text-xs text-center text-gray-600 mt-4">
                  Snow Fairies is a 501(c)(3) nonprofit. Donations are tax-deductible.
                </p>
              </div>
            </div>
          </div>
          
          {/* Statistics */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-blue-600">1000+</div>
              <div className="text-gray-600">Members</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-purple-600">$50K+</div>
              <div className="text-gray-600">Raised for Scholarships</div>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="text-3xl font-bold text-blue-600">200+</div>
              <div className="text-gray-600">Women Sponsored</div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Donate Modal */}
      <DonateModal 
        isOpen={donateModalOpen} 
        onClose={() => setDonateModalOpen(false)} 
      />
    </>
  );
}