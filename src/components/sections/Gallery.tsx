"use client";

import { useState, useEffect } from "react";
import ImageLightbox from "@/components/ImageLightbox";
import { loadPastEvents, getCategoryEmoji, type PastEvent } from "@/lib/events";

export default function GallerySection() {
  const [events, setEvents] = useState<PastEvent[]>([]);
  const [displayedEvents, setDisplayedEvents] = useState<PastEvent[]>([]);
  const [showAll, setShowAll] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<PastEvent | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  const INITIAL_DISPLAY = 6;

  useEffect(() => {
    // Load events from JSON files
    const fetchEvents = async () => {
      setLoading(true);
      const loadedEvents = await loadPastEvents();
      
      // If no events loaded from files, use fallback data
      if (loadedEvents.length === 0) {
        const fallbackEvents: PastEvent[] = [
          {
            id: "event-1",
            title: "Crystal Mountain Ski Day 2024",
            date: "February 2024",
            description: "Over 30 women joined us for a day of skiing and snowboarding at Crystal Mountain. Perfect powder conditions and amazing vibes!",
            attendees: 32,
            location: "Crystal Mountain Resort",
            images: [
              { filename: "image-1.jpg", alt: "Group of women skiers at Crystal Mountain summit", caption: "Summit celebration!" },
              { filename: "image-2.jpg", alt: "Powder skiing action shot", caption: "Fresh tracks!" }
            ],
            featured: true,
            category: "ski-day",
            difficulty: "all-levels"
          },
          {
            id: "event-2",
            title: "Beginner's Snowboard Workshop",
            date: "January 2024",
            description: "Our first-timer friendly workshop helped 15 women learn the basics of snowboarding in a supportive environment.",
            attendees: 15,
            location: "Snoqualmie Pass",
            images: [
              { filename: "image-1.jpg", alt: "Women learning to snowboard", caption: "First day on the board!" }
            ],
            featured: true,
            category: "workshop",
            difficulty: "beginner"
          },
          // Add more events for demo
          {
            id: "event-3",
            title: "Stevens Pass Weekend Trip",
            date: "December 2023",
            description: "A weekend getaway combining skiing, hot cocoa, and friendship.",
            attendees: 28,
            location: "Stevens Pass",
            images: [],
            featured: false,
            category: "weekend-trip",
            difficulty: "intermediate"
          },
          {
            id: "event-4",
            title: "Alpental Advanced Clinic",
            date: "March 2023",
            description: "Advanced riders pushed their limits with expert coaching.",
            attendees: 18,
            location: "Alpental",
            images: [],
            featured: false,
            category: "clinic",
            difficulty: "advanced"
          },
          {
            id: "event-5",
            title: "Mt. Baker Adventure Day",
            date: "February 2023",
            description: "Epic powder day at Mt. Baker!",
            attendees: 25,
            location: "Mt. Baker",
            images: [],
            featured: false,
            category: "ski-day",
            difficulty: "intermediate"
          },
          {
            id: "event-6",
            title: "Season Kickoff Meetup",
            date: "November 2022",
            description: "Our community gathered to kick off the season.",
            attendees: 45,
            location: "Seattle",
            images: [],
            featured: false,
            category: "meetup",
            difficulty: "all-levels"
          },
          {
            id: "event-7",
            title: "Women's Ski Camp",
            date: "January 2023",
            description: "Three-day intensive ski improvement camp.",
            attendees: 22,
            location: "Crystal Mountain",
            images: [],
            featured: false,
            category: "workshop",
            difficulty: "intermediate"
          },
          {
            id: "event-8",
            title: "Night Skiing Social",
            date: "February 2023",
            description: "Evening skiing under the lights with hot chocolate breaks.",
            attendees: 35,
            location: "Snoqualmie Pass",
            images: [],
            featured: false,
            category: "ski-day",
            difficulty: "all-levels"
          }
        ];
        setEvents(fallbackEvents);
        setDisplayedEvents(fallbackEvents.slice(0, INITIAL_DISPLAY));
      } else {
        setEvents(loadedEvents);
        setDisplayedEvents(loadedEvents.slice(0, INITIAL_DISPLAY));
      }
      setLoading(false);
    };

    fetchEvents();
  }, []);

  const handleViewPhotos = (event: PastEvent) => {
    if (event.images && event.images.length > 0) {
      setSelectedEvent(event);
      setCurrentImageIndex(0);
      setLightboxOpen(true);
    }
  };

  const handleShowMore = () => {
    if (showAll) {
      setDisplayedEvents(events.slice(0, INITIAL_DISPLAY));
    } else {
      setDisplayedEvents(events);
    }
    setShowAll(!showAll);
  };

  const handleNextImage = () => {
    if (selectedEvent && selectedEvent.images) {
      setCurrentImageIndex((prev) => 
        (prev + 1) % selectedEvent.images.length
      );
    }
  };

  const handlePreviousImage = () => {
    if (selectedEvent && selectedEvent.images) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? selectedEvent.images.length - 1 : prev - 1
      );
    }
  };

  if (loading) {
    return (
      <section id="gallery" className="min-h-screen flex items-center justify-center bg-gray-100 py-20">
        <div className="text-center">
          <div className="text-4xl mb-4">❄️</div>
          <p className="text-gray-600">Loading past events...</p>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="gallery" className="min-h-screen flex items-center justify-center bg-gray-100 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-center">Past Events</h2>
          <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
            Relive the amazing moments from our previous adventures. Every event is a celebration of women supporting women on the mountain!
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {displayedEvents.map((event) => (
              <div key={event.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                {/* Image Placeholder */}
                <div className="h-56 bg-gradient-to-br from-blue-200 via-blue-300 to-purple-300 flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-black/10"></div>
                  <div className="text-white text-center z-10 p-4">
                    <span className="text-5xl mb-2 block">{getCategoryEmoji(event.category)}</span>
                    <p className="text-sm italic opacity-90">
                      {event.images && event.images[0] ? event.images[0].alt : `${event.title} photo`}
                    </p>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-gray-900">{event.title}</h3>
                  </div>
                  <p className="text-sm text-blue-600 font-medium mb-2">{event.date}</p>
                  <p className="text-gray-600 mb-4 line-clamp-3">{event.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-500 flex items-center">
                      <span className="mr-2">👥</span>
                      {event.attendees} participants
                    </span>
                    <button 
                      onClick={() => handleViewPhotos(event)}
                      className={`font-medium ${
                        event.images && event.images.length > 0 
                          ? 'text-blue-600 hover:text-blue-700' 
                          : 'text-gray-400 cursor-not-allowed'
                      }`}
                      disabled={!event.images || event.images.length === 0}
                    >
                      {event.images && event.images.length > 0 
                        ? 'View Photos →' 
                        : 'No Photos'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600 mb-4">
              {showAll 
                ? "That's all our past events so far!" 
                : `Showing ${displayedEvents.length} of ${events.length} events`}
            </p>
            {events.length > INITIAL_DISPLAY && (
              <button 
                onClick={handleShowMore}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                {showAll ? 'Show Less' : `View All ${events.length} Past Events`}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {selectedEvent && (
        <ImageLightbox
          images={selectedEvent.images || []}
          eventId={selectedEvent.id}
          eventTitle={selectedEvent.title}
          currentIndex={currentImageIndex}
          isOpen={lightboxOpen}
          onClose={() => setLightboxOpen(false)}
          onNext={handleNextImage}
          onPrevious={handlePreviousImage}
        />
      )}
    </>
  );
}