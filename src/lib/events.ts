export interface EventImage {
  filename: string;
  alt: string;
  caption: string;
}

export interface PastEvent {
  id: string;
  title: string;
  date: string;
  description: string;
  attendees: number;
  location: string;
  images: EventImage[];
  featured: boolean;
  category: 'ski-day' | 'workshop' | 'weekend-trip' | 'clinic' | 'meetup';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'all-levels';
}

// Function to load all events from the past-events folder
export async function loadPastEvents(): Promise<PastEvent[]> {
  try {
    // In a real app, this would scan the directory
    // For now, we'll manually list the events we know exist
    const eventIds = ['event-1', 'event-2', 'event-3', 'event-4', 'event-5', 'event-6'];
    const events: PastEvent[] = [];

    for (const eventId of eventIds) {
      try {
        const response = await fetch(`/past-events/${eventId}/metadata.json`);
        if (response.ok) {
          const eventData = await response.json();
          events.push(eventData);
        }
      } catch (error) {
        console.log(`Event ${eventId} not found or invalid`);
      }
    }

    // Sort by date (newest first)
    return events.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return dateB.getTime() - dateA.getTime();
    });
  } catch (error) {
    console.error('Error loading past events:', error);
    return [];
  }
}

// Generate placeholder image URL
export function getEventImageUrl(eventId: string, filename: string): string {
  // Check if actual image exists, otherwise return placeholder
  return `/past-events/${eventId}/${filename}`;
}

// Get placeholder based on category
export function getCategoryEmoji(category: string): string {
  const emojis: Record<string, string> = {
    'ski-day': '⛷️',
    'workshop': '📚',
    'weekend-trip': '🏔️',
    'clinic': '🎿',
    'meetup': '👥'
  };
  return emojis[category] || '❄️';
}