import React from "react";

const PopularSports = () => {
  const sports = [
    { name: "Badminton", image: "/assets/placeholder.png" },
    { name: "Football", image: "/assets/placeholder.png" },
    { name: "Cricket", image: "/assets/placeholder.png" },
    { name: "Swimming", image: "/assets/placeholder.png" },
    { name: "Tennis", image: "/assets/placeholder.png" },
    { name: "Table Tennis", image: "/assets/placeholder.png" },
  ];

  return (
    <div className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Popular Sports</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sports.map((sport) => (
          <div
            key={sport.name}
            className="relative rounded-xl overflow-hidden bg-white shadow-sm"
          >
            <img
              src={sport.image}
              alt={sport.name}
              className="w-full h-28 md:h-32 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-2 text-center">
              <span className="inline-block bg-white/90 text-gray-900 text-xs font-semibold px-3 py-1 rounded-full">
                {sport.name}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularSports;
