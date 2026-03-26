# Past Events Management

## How to Add a New Event

1. Create a new folder: `event-{number}`
2. Add a `metadata.json` file with the following structure:

```json
{
  "id": "event-{number}",
  "title": "Event Name",
  "date": "Month Year",
  "description": "Event description",
  "attendees": 30,
  "location": "Location Name",
  "images": [
    {
      "filename": "image-1.jpg",
      "alt": "Description of the image",
      "caption": "Caption for lightbox display"
    }
  ],
  "featured": true/false,
  "category": "ski-day|workshop|weekend-trip|clinic|meetup",
  "difficulty": "beginner|intermediate|advanced|all-levels"
}
```

3. Add your images to the same folder with matching filenames
4. The event will automatically appear in the Gallery section

## Categories
- `ski-day`: Regular ski/snowboard days
- `workshop`: Learning sessions
- `weekend-trip`: Multi-day trips
- `clinic`: Advanced training sessions
- `meetup`: Social gatherings

## Notes
- Images are optional but recommended
- Events are sorted by date (newest first)
- Featured events can be highlighted differently if needed