const destinations = [
  {
    id: 1,
    name: "Rajasthan (Jaipur)",
    nights: 5,
    highlights: ["Amer Fort", "City Palace", "Markets"],
    services: ["Hotel stay", "Breakfast", "Guided tour"],
     img: "https://images.unsplash.com/photo-1603262110263-fb0112e7cc33?auto=format&fit=crop&w=1200&q=80", 
    itinerary: [
      { day: 1, title: "Arrival & Relax", places: ["Check-in", "Bazaar walk"] },
      { day: 2, title: "Historic Jaipur", places: ["Amer Fort", "City Palace"] },
      { day: 3, title: "Markets & Culture", places: ["Hawa Mahal", "Shopping"] },
    ],
    soloItinerary: [
      { day: 1, title: "Arrival & Local Walk", places: ["Check-in", "Food crawl"] },
      { day: 2, title: "Key Sights", places: ["Amer Fort", "City Palace"] },
    ],
  },

  {
    id: 2,
    name: "Goa",
    nights: 4,
    highlights: ["Beaches", "Water sports"],
    services: ["Beach resort", "Breakfast", "Boat trip"],
    img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      { day: 1, title: "Arrival & Beach Chill", places: ["Check-in", "Beach time"] },
      { day: 2, title: "Water Sports", places: ["Jet ski", "Parasailing"] },
    ],
    soloItinerary: [{ day: 1, title: "Social Beach", places: ["Beach volleyball", "Shack hop"] }],
  },

  {
    id: 3,
    name: "Kerala (Alleppey)",
    nights: 3,
    highlights: ["Houseboat", "Backwaters"],
    services: ["Houseboat stay", "Meals"],
    img: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80", 
    itinerary: [
      { day: 1, title: "Arrival & Backwater Intro", places: ["Check-in", "Village walk"] },
      { day: 2, title: "Houseboat Experience", places: ["Backwater cruise", "Cooking demo"] },
    ],
    soloItinerary: [{ day: 1, title: "Relaxed Houseboat", places: ["Sunrise on deck"] }],
  },

  {
    id: 4,
    name: "Himachal (Manali)",
    nights: 4,
    highlights: ["Solang Valley", "Rohtang"],
    services: ["Hotel", "Local transfers"],
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      { day: 1, title: "Arrival & Mall Road", places: ["Check-in", "Local market"] },
      { day: 2, title: "Solang Valley", places: ["Adventure sports"] },
    ],
    soloItinerary: [{ day: 1, title: "Chill & Meet Travelers", places: ["Hostel social"] }],
  },

  {
    id: 5,
    name: "Ladakh (Pangong)",
    nights: 5,
    highlights: ["Pangong Lake", "Leh"],
    services: ["Camp stay", "Permits assistance"],
     img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80", 
    itinerary: [
      { day: 1, title: "Acclimatize in Leh", places: ["Rest", "Market"] },
      { day: 2, title: "Leh Local", places: ["Shanti Stupa", "Leh Palace"] },
      { day: 3, title: "Drive to Pangong", places: ["Scenic drive", "Camp at lake"] },
    ],
    soloItinerary: [{ day: 1, title: "Join Small Group", places: ["Shared jeep to Pangong"] }],
  },

  {
    id: 6,
    name: "Uttarakhand (Nainital)",
    nights: 3,
    highlights: ["Naini Lake", "Temples"],
    services: ["Hotel", "Boat ride"],
    img: "https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      { day: 1, title: "Arrival & Boat Ride", places: ["Check-in", "Naini Lake boat"] },
      { day: 2, title: "Local Sights", places: ["Naina Devi", "Cable car"] },
    ],
    soloItinerary: [{ day: 1, title: "Lake & Cafe Hops", places: ["Local cafes", "Sunset point"] }],
  },

  {
    id: 7,
    name: "Tamil Nadu (Madurai)",
    nights: 3,
    highlights: ["Temples", "Cultural tours"],
    services: ["Hotel", "Guide"],
    img: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      { day: 1, title: "Meenakshi Temple", places: ["Temple visit"] },
      { day: 2, title: "Culture", places: ["Mahal visit"] },
    ],
    soloItinerary: [{ day: 1, title: "Temple Trail", places: ["Sunrise at temple"] }],
  },

  {
    id: 8,
    name: "Karnataka (Coorg)",
    nights: 3,
    highlights: ["Coffee estates", "Waterfalls"],
    services: ["Homestay", "Trekking"],
    img: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba?auto=format&fit=crop&w=1200&q=80",
    itinerary: [
      { day: 1, title: "Coffee Walk", places: ["Estate tour"] },
      { day: 2, title: "Waterfalls", places: ["Iruppu Falls"] },
    ],
    soloItinerary: [{ day: 1, title: "Homestay Meetup", places: ["Bonfire"] }],
  },

  {
    id: 9,
    name: "West Bengal (Darjeeling)",
    nights: 4,
    highlights: ["Tea gardens", "Toy train"],
    services: ["Hotel", "Sightseeing"],
    img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80", 
    itinerary: [
      { day: 1, title: "Toy Train", places: ["Ride"] },
      { day: 2, title: "Tea Garden", places: ["Estate visit"] },
    ],
    soloItinerary: [{ day: 1, title: "Sunrise & Trek", places: ["Tiger Hill"] }],
  },

  {
    id: 10,
    name: "Gujarat (Rann of Kutch)",
    nights: 2,
    highlights: ["Great Rann", "Crafts"],
    services: ["Camp", "Cultural show"],
   img: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=1200&q=80", 
    itinerary: [
      { day: 1, title: "Explore Crafts", places: ["Market"] },
      { day: 2, title: "Rann Visit", places: ["Sunset at Rann"] },
    ],
    soloItinerary: [{ day: 1, title: "Cultural Evening", places: ["Show"] }],
  },
];

export default destinations;
