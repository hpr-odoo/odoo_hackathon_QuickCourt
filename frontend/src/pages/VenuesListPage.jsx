import React, { useMemo, useState } from "react";
import {
  MapPin,
  SlidersHorizontal,
  X,
  ChevronLeft,
  ChevronRight,
  Search as SearchIcon,
} from "lucide-react";
import VenueCard from "../components/home/VenueCard";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Checkbox } from "../components/ui/checkbox";

const mockVenues = [
  {
    name: "SBR Badminton",
    location: "Gandhinagar",
    rating: 2.5,
    reviews: 6,
    tags: ["Badminton", "Indoor", "Top Rated", "Budget"],
    image: "/assets/placeholder.png",
    price: 800,
  },
  {
    name: "Adani Sportsline Arena",
    location: "Shantigram",
    rating: 2.8,
    reviews: 12,
    tags: ["Football", "Cricket", "Outdoor"],
    image: "/assets/placeholder.png",
    price: 1500,
  },
  {
    name: "The Racquet Academy",
    location: "Bopal",
    rating: 2.7,
    reviews: 9,
    tags: ["Tennis", "Coaching"],
    image: "/assets/placeholder.png",
    price: 1200,
  },
  {
    name: "EKA Club",
    location: "Kankaria",
    rating: 1.6,
    reviews: 15,
    tags: ["Swimming", "Gym", "Multi-sport"],
    image: "/assets/placeholder.png",
    price: 2000,
  },
  {
    name: "Phoenix Sports Complex",
    location: "Mumbai",
    rating: 2.4,
    reviews: 8,
    tags: ["Basketball", "Indoor", "Premium"],
    image: "/assets/placeholder.png",
    price: 1800,
  },
  {
    name: "Sardar Patel Stadium",
    location: "Motera",
    rating: 4.9,
    reviews: 25,
    tags: ["Cricket", "Outdoor", "Professional"],
    image: "/assets/placeholder.png",
    price: 3000,
  },
  {
    name: "City Tennis Club",
    location: "Vasai",
    rating: 4.3,
    reviews: 7,
    tags: ["Tennis", "Outdoor", "Budget"],
    image: "/assets/placeholder.png",
    price: 600,
  },
  {
    name: "Aqua Fitness Center",
    location: "Prahlad Nagar",
    rating: 4.6,
    reviews: 18,
    tags: ["Swimming", "Indoor", "Fitness"],
    image: "/assets/placeholder.png",
    price: 1400,
  },
  {
    name: "Goal Football Arena",
    location: "Nikol",
    rating: 4.2,
    reviews: 11,
    tags: ["Football", "Outdoor", "Budget"],
    image: "/assets/placeholder.png",
    price: 900,
  },
  {
    name: "Ace Badminton Academy",
    location: "Maninagar",
    rating: 4.5,
    reviews: 14,
    tags: ["Badminton", "Indoor", "Coaching"],
    image: "/assets/placeholder.png",
    price: 700,
  },
  {
    name: "Royal Sports Club",
    location: "Vastrapur",
    rating: 4.7,
    reviews: 20,
    tags: ["Tennis", "Swimming", "Premium"],
    image: "/assets/placeholder.png",
    price: 2500,
  },
  {
    name: "Thunder Basketball Court",
    location: "Chandkheda",
    rating: 4.1,
    reviews: 5,
    tags: ["Basketball", "Outdoor", "Budget"],
    image: "/assets/placeholder.png",
    price: 500,
  },
  {
    name: "Elite Fitness Arena",
    location: "SG Highway",
    rating: 4.8,
    reviews: 22,
    tags: ["Gym", "Indoor", "Premium"],
    image: "/assets/placeholder.png",
    price: 2200,
  },
  {
    name: "Green Valley Cricket Ground",
    location: "Thaltej",
    rating: 4.4,
    reviews: 16,
    tags: ["Cricket", "Outdoor", "Top Rated"],
    image: "/assets/placeholder.png",
    price: 1600,
  },
  {
    name: "Splash Swimming Pool",
    location: "Navrangpura",
    rating: 4.2,
    reviews: 9,
    tags: ["Swimming", "Indoor", "Budget"],
    image: "/assets/placeholder.png",
    price: 800,
  },
  {
    name: "Champions Tennis Academy",
    location: "Bodakdev",
    rating: 4.6,
    reviews: 13,
    tags: ["Tennis", "Indoor", "Coaching"],
    image: "/assets/placeholder.png",
    price: 1300,
  },
];

const SidebarFilters = ({ values, setValues, onClear }) => {
  return (
    <div className="space-y-6">
      <div>
        <Label
          htmlFor="venue-search"
          className="text-sm font-medium text-gray-700"
        >
          Search for venue name
        </Label>
        <div className="flex items-center border border-gray-300 rounded-md px-3 h-10 mt-2">
          <SearchIcon className="w-4 h-4 text-gray-400 mr-2" />
          <Input
            id="venue-search"
            type="text"
            value={values.search}
            onChange={(e) =>
              setValues((s) => ({ ...s, search: e.target.value }))
            }
            placeholder="Search venues"
            className="border-0 p-0 h-auto focus-visible:ring-0"
          />
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700">
          Filter by sport type
        </Label>
        <Select
          value={values.sport}
          onValueChange={(value) => setValues((s) => ({ ...s, sport: value }))}
        >
          <SelectTrigger className="w-full mt-2">
            <SelectValue placeholder="All sports" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All sports</SelectItem>
            <SelectItem value="Badminton">Badminton</SelectItem>
            <SelectItem value="Tennis">Tennis</SelectItem>
            <SelectItem value="Football">Football</SelectItem>
            <SelectItem value="Cricket">Cricket</SelectItem>
            <SelectItem value="Swimming">Swimming</SelectItem>
            <SelectItem value="Basketball">Basketball</SelectItem>
            <SelectItem value="Gym">Gym</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700">
          Price range (per hour)
        </Label>
        <div className="mt-3">
          <Slider
            value={[values.price]}
            onValueChange={([value]) =>
              setValues((s) => ({ ...s, price: value }))
            }
            max={3500}
            min={0}
            step={50}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-2">
            <span>₹0</span>
            <span>₹{values.price.toLocaleString()}</span>
            <span>₹3,500</span>
          </div>
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium text-gray-700 mb-3 block">
          Minimum rating
        </Label>
        <div className="space-y-3">
          {[
            { label: "1 & above", value: 1 },
            { label: "2 & above", value: 2 },
            { label: "3 & above", value: 3 },
            { label: "4 & above", value: 4 },
          ].map((item, i) => (
            <div key={item.value} className="flex items-center space-x-2">
              <Checkbox
                id={`rating-${item.value}`}
                checked={values.ratings[i]}
                onCheckedChange={(checked) => {
                  const next = [...values.ratings];
                  next[i] = !!checked;
                  setValues((s) => ({ ...s, ratings: next }));
                }}
              />
              <Label
                htmlFor={`rating-${item.value}`}
                className="text-sm font-normal text-gray-700"
              >
                {item.label} ⭐
              </Label>
            </div>
          ))}
        </div>
      </div>

      <Button type="button" onClick={onClear} className="w-full">
        Clear Filters
      </Button>
    </div>
  );
};

const VenuesListPage = () => {
  const [filters, setFilters] = useState({
    search: "",
    sport: "all",
    price: 1500,
    ratings: [false, false, false, false],
  });
  const [openFilters, setOpenFilters] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const city = "Ahmedabad";

  const filteredVenues = useMemo(() => {
    return mockVenues.filter((venue) => {
      // Search filter
      if (
        filters.search &&
        !venue.name.toLowerCase().includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Sport filter
      if (
        filters.sport &&
        filters.sport !== "all" &&
        !venue.tags.some((tag) =>
          tag.toLowerCase().includes(filters.sport.toLowerCase())
        )
      ) {
        return false;
      }

      // Price filter
      if (venue.price > filters.price) {
        return false;
      }

      // Rating filter
      const ratingFilters = filters.ratings;
      const hasActiveRatingFilter = ratingFilters.some(Boolean);
      if (hasActiveRatingFilter) {
        const meetsRatingCriteria = ratingFilters.some((isActive, index) => {
          if (!isActive) return false;
          const minRating = index + 1;
          return venue.rating >= minRating;
        });
        if (!meetsRatingCriteria) return false;
      }

      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredVenues.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentVenues = filteredVenues.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const clearFilters = () => {
    setFilters({
      search: "",
      sport: "all",
      price: 1500,
      ratings: [false, false, false, false],
    });
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, 4, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(
          1,
          "...",
          totalPages - 3,
          totalPages - 2,
          totalPages - 1,
          totalPages
        );
      } else {
        pages.push(
          1,
          "...",
          currentPage - 1,
          currentPage,
          currentPage + 1,
          "...",
          totalPages
        );
      }
    }

    return pages.map((page, index) => (
      <Button
        key={index}
        variant={page === currentPage ? "default" : "outline"}
        size="sm"
        className="h-8 w-8 p-0"
        onClick={() => typeof page === "number" && handlePageChange(page)}
        disabled={page === "..."}
      >
        {page}
      </Button>
    ));
  };

  return (
    <div className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="mb-4 text-center">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-900">
            Sports Venues in {city}: Discover and Book Nearby Venues
          </h1>
        </div>

        <div className="md:hidden flex items-center gap-2 mb-4">
          <div className="flex-1 flex items-center border border-gray-300 rounded-md px-3 h-10">
            <MapPin className="w-4 h-4 text-gray-400 mr-2" />
            <Input
              value={filters.search}
              onChange={(e) =>
                setFilters((s) => ({ ...s, search: e.target.value }))
              }
              placeholder="Search for venue name"
              className="border-0 p-0 h-auto focus-visible:ring-0"
            />
          </div>
          <Button
            type="button"
            onClick={() => setOpenFilters(true)}
            variant="outline"
            size="sm"
            className="h-10 px-3"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="hidden lg:block lg:col-span-3">
            <div className="border rounded-lg p-4 sticky top-24">
              <SidebarFilters
                values={filters}
                setValues={setFilters}
                onClear={clearFilters}
              />
            </div>
          </aside>

          <section className="lg:col-span-9">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {currentVenues.map((venue, idx) => (
                <VenueCard key={idx} venue={venue} />
              ))}
            </div>

            {currentVenues.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">
                  No venues found matching your criteria.
                </p>
                <Button
                  onClick={clearFilters}
                  variant="outline"
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              </div>
            )}

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-8">
                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>

                {renderPagination()}

                <Button
                  variant="outline"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            )}
          </section>
        </div>
      </div>

      {openFilters && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setOpenFilters(false)}
          />
          <div className="ml-auto h-full w-80 max-w-[85%] bg-white shadow-xl p-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold">Filters</h3>
              <Button
                onClick={() => setOpenFilters(false)}
                variant="outline"
                size="sm"
                className="h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            <SidebarFilters
              values={filters}
              setValues={setFilters}
              onClear={clearFilters}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default VenuesListPage;
