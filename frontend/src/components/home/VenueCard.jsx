import React from "react";
import { Star, MapPin } from "lucide-react";

const VenueCard = ({ venue }) => {
  const displayedTags = Array.isArray(venue.tags) ? venue.tags.slice(0, 4) : [];
  const getTagClasses = (tag) => {
    const t = String(tag).toLowerCase();
    // Color variants by category
    if (t.includes("top") && t.includes("rated")) {
      return "bg-amber-50 text-amber-700 border-amber-200";
    }
    if (t.includes("budget")) {
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    }
    if (t.includes("indoor")) {
      return "bg-sky-50 text-sky-700 border-sky-200";
    }
    if (t.includes("outdoor")) {
      return "bg-blue-50 text-blue-700 border-blue-200";
    }
    // Sports or others
    return "bg-gray-50 text-gray-700 border-gray-200";
  };
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white h-full flex flex-col">
      <img
        src={venue.image}
        alt={venue.name}
        className="w-full h-40 object-cover"
      />
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold text-base text-gray-900 truncate">
          {venue.name}
        </h3>
        <div className="flex items-center text-sm text-gray-600 mt-1">
          <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
          {venue.rating} ({venue.reviews})
        </div>
        <div className="flex items-center text-sm text-gray-600 mt-1">
          <MapPin className="w-4 h-4 mr-1" />
          {venue.location}
        </div>
        <div className="mt-3 flex flex-wrap gap-2 min-h-[48px]">
          {displayedTags.map((tag, index) => (
            <span
              key={index}
              className={`inline-flex items-center h-6 px-2 rounded-full border text-[11px] font-medium ${getTagClasses(
                tag
              )}`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VenueCard;
