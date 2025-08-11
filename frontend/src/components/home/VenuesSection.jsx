import React, { useRef } from "react";
import VenueCard from "./VenueCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

const VenuesSection = ({ limited = false }) => {
  // Dummy data for now
  const allVenues = [
    {
      name: "SBR Badminton",
      location: "Vaishnodevi Cir",
      rating: 4.5,
      reviews: 6,
      tags: ["Badminton", "Indoor", "Top Rated", "Budget"],
      image: "/assets/placeholder.png",
    },
    {
      name: "Adani Sportsline Arena",
      location: "Shantigram",
      rating: 4.8,
      reviews: 12,
      tags: ["Football", "Cricket", "Outdoor"],
      image: "/assets/placeholder.png",
    },
    {
      name: "The Racquet Academy",
      location: "Bopal",
      rating: 4.7,
      reviews: 9,
      tags: ["Tennis", "Coaching"],
      image: "/assets/placeholder.png",
    },
    {
      name: "EKA Club",
      location: "Kankaria",
      rating: 4.6,
      reviews: 15,
      tags: ["Swimming", "Gym", "Multi-sport"],
      image: "/assets/placeholder.png",
    },
  ];

  // Show only first 3 venues if limited is true
  const venues = limited ? allVenues.slice(0, 3) : allVenues;

  const scrollRef = useRef(null);

  const scrollByCard = (dir = 1) => {
    const container = scrollRef.current;
    if (!container) return;
    const card = container.querySelector("[data-venue-card]");
    const amount = card ? card.getBoundingClientRect().width + 24 : 320;
    container.scrollBy({ left: dir * amount, behavior: "smooth" });
  };

  return (
    <div className="mt-6">
      {/* Scroll Container */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto no-scrollbar scroll-smooth pb-2"
      >
        {venues.map((venue, index) => (
          <div key={index} data-venue-card className="shrink-0 w-72">
            <VenueCard venue={venue} />
          </div>
        ))}
      </div>

      {/* Centered Arrows Below */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous"
          onClick={() => scrollByCard(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border bg-white shadow hover:bg-gray-50"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          aria-label="Next"
          onClick={() => scrollByCard(1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border bg-white shadow hover:bg-gray-50"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default VenuesSection;
