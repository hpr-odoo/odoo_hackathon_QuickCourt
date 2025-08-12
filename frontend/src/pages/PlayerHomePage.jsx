import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// FullCalendar
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
// Icons
import {
  Calendar,
  MapPin,
  Clock,
  Users,
  Building2,
  Star,
  TrendingUp,
  Activity,
  Bookmark,
  Plus,
  ChevronRight,
  Search,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

const mockUserBookings = [
  {
    id: 1,
    venue: "SBR Badminton Arena",
    location: "Vaishnodevi Circle",
    date: "2025-08-15",
    time: "10:00 AM",
    sport: "Badminton",
    status: "pending",
    image: "/assets/badminton.jpg",
  },
  {
    id: 2,
    venue: "The Racquet Academy",
    location: "Bopal",
    date: "2025-08-12",
    time: "6:00 PM",
    sport: "Tennis",
    status: "completed",
    rating: 4.5,
    image: "/assets/tennis.jpg",
  },
  {
    id: 3,
    venue: "Phoenix Cricket Ground",
    location: "Satellite",
    date: "2025-08-18",
    time: "7:00 AM",
    sport: "Cricket",
    status: "pending",
    image: "/assets/cricket.png",
  },
];

const mockNearbyVenues = [
  {
    id: 1,
    name: "SBR Badminton Arena",
    location: "Vaishnodevi Circle",
    rating: 4.8,
    distance: "1.2 km",
    price: 800,
    image: "/assets/badminton.jpg",
  },
  {
    id: 2,
    name: "Premier Football Turf",
    location: "Shilaj",
    rating: 4.7,
    distance: "2.1 km",
    price: 1200,
    image: "/assets/football.jpg",
  },
  {
    id: 3,
    name: "AquaFit Swimming Pool",
    location: "Bodakdev",
    rating: 4.6,
    distance: "1.8 km",
    price: 500,
    image: "/assets/swimming.jpg",
  },
];

// --- HELPER FUNCTIONS ---
const to24h = (time12h) => {
  if (!time12h) return "00:00";
  const [time, modifier] = time12h.split(" ");
  let [hours, minutes] = time.split(":");
  if (hours === "12") hours = "00";
  if (modifier?.toUpperCase() === "PM") {
    hours = String(parseInt(hours, 10) + 12).padStart(2, "0");
  }
  return `${String(hours).padStart(2, "0")}:${minutes}`;
};

const combineDateTime = (dateStr, timeStr) => {
  try {
    const t = to24h(timeStr);
    return `${dateStr}T${t}:00`;
  } catch {
    return dateStr;
  }
};

// --- SUB-COMPONENTS for better structure ---

const DashboardHeader = ({ user }) => {
  const formatDate = (date) =>
    new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);

  return (
    <div className="mb-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-lg text-slate-600 font-medium">
            {formatDate(new Date())}
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Welcome back, {user?.fullName?.split(" ")[0] || "Player"}!
          </h1>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/venues"
            className="inline-flex items-center justify-center px-5 py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all duration-300 shadow-sm hover:shadow-lg hover:-translate-y-0.5"
          >
            <Plus className="h-5 w-5 mr-2" />
            Book a Venue
          </Link>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value, colorClass, isLoading }) => {
  if (isLoading) {
    return (
      <div className="bg-white rounded-2xl p-5 shadow-sm animate-pulse">
        <div className="flex items-center">
          <div className="w-12 h-12 bg-slate-200 rounded-xl"></div>
          <div className="ml-4 flex-1">
            <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
            <div className="h-6 bg-slate-200 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-md border border-slate-100/80 hover:shadow-xl transition-all duration-300">
      <div className="flex items-center">
        <div className={`p-3 ${colorClass.bg} rounded-xl`}>
          {React.createElement(icon, {
            className: `h-6 w-6 ${colorClass.text}`,
          })}
        </div>
        <div className="ml-4">
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
    </div>
  );
};

const BookingWidget = () => (
  <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100/80 mb-8">
    <h3 className="text-xl font-bold text-slate-900 mb-4">
      Find & Book a Venue
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
      <div className="lg:col-span-2">
        <label
          htmlFor="sport"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Sport / Activity
        </label>
        <div className="relative">
          <Activity className="h-5 w-5 text-slate-400 absolute top-1/2 left-3 -translate-y-1/2" />
          <input
            type="text"
            id="sport"
            placeholder="e.g., Badminton, Cricket"
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
      <div>
        <label
          htmlFor="date"
          className="block text-sm font-medium text-slate-700 mb-1"
        >
          Date
        </label>
        <div className="relative">
          <CalendarDays className="h-5 w-5 text-slate-400 absolute top-1/2 left-3 -translate-y-1/2" />
          <input
            type="date"
            id="date"
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
      <button className="w-full bg-blue-600 text-white font-semibold rounded-lg py-2.5 hover:bg-blue-700 transition-colors shadow-sm flex items-center justify-center">
        <Search className="h-5 w-5 mr-2" />
        Search
      </button>
    </div>
  </div>
);

const UpcomingBookingCard = ({ booking }) => (
  <Link to={`/bookings/${booking.id}`} className="block group">
    <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl border border-slate-200/60 group-hover:bg-slate-50 group-hover:shadow-lg transition-all duration-300">
      <img
        src={booking.image}
        alt={booking.sport}
        className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wider">
          {booking.sport}
        </p>
        <h4 className="font-bold text-slate-800 text-lg truncate">
          {booking.venue}
        </h4>
        <div className="flex items-center text-sm text-slate-500 mt-1">
          <MapPin className="h-4 w-4 mr-1.5 flex-shrink-0" />
          <span className="truncate">{booking.location}</span>
        </div>
        <div className="flex items-center text-sm text-slate-500 mt-0.5">
          <Clock className="h-4 w-4 mr-1.5 flex-shrink-0" />
          <span>
            {booking.date} at {booking.time}
          </span>
        </div>
      </div>
      <ChevronRight className="h-6 w-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
    </div>
  </Link>
);

const NearbyVenueCard = ({ venue }) => (
  <div className="bg-white rounded-2xl overflow-hidden shadow-md border border-slate-100/80 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
    <div className="relative">
      <img
        src={venue.image}
        alt={venue.name}
        className="w-full h-44 object-cover"
      />
      <div className="absolute top-3 right-3 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-slate-800 flex items-center">
        <MapPin className="w-3 h-3 mr-1" /> {venue.distance}
      </div>
    </div>
    <div className="p-5">
      <div className="flex justify-between items-start">
        <h3 className="font-bold text-slate-900 text-lg mb-2 truncate pr-2">
          {venue.name}
        </h3>
        <div className="flex items-center flex-shrink-0 bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full">
          <Star className="h-4 w-4 text-yellow-500" fill="currentColor" />
          <span className="text-sm font-semibold ml-1">{venue.rating}</span>
        </div>
      </div>
      <p className="text-sm text-slate-600 mb-4">{venue.location}</p>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xl font-bold text-slate-900">₹{venue.price}</p>
          <p className="text-xs font-medium text-slate-500">per hour</p>
        </div>
        <Link
          to={`/venues/${venue.id}`}
          className="px-5 py-2.5 bg-blue-100 text-blue-700 font-semibold rounded-lg hover:bg-blue-600 hover:text-white transition-all duration-300"
        >
          Book Now
        </Link>
      </div>
    </div>
  </div>
);

// --- MAIN COMPONENT ---
const PlayerHomePage = () => {
  const { user } = useAuth();
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [upcomingBookings, setUpcomingBookings] = useState([]);

  // Simulate loading data
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        totalBookings: 15,
        hoursPlayed: 42,
        favoriteVenues: 8,
        achievements: 3,
      });

      const upcoming = mockUserBookings.filter((b) => b.status === "pending");
      setUpcomingBookings(upcoming);

      const allEvents = mockUserBookings.map((b) => ({
        id: `booking-${b.id}`,
        title: `${b.sport} @ ${b.venue}`,
        start: combineDateTime(b.date, b.time),
        allDay: false,
        extendedProps: { status: b.status },
        backgroundColor: b.status === "pending" ? "#3b82f6" : "#16a34a", // blue-500 or green-600
        borderColor: b.status === "pending" ? "#3b82f6" : "#16a34a",
      }));
      setCalendarEvents(allEvents);

      setIsLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  const statCardsData = [
    {
      label: "Total Bookings",
      value: stats.totalBookings,
      icon: Calendar,
      color: { bg: "bg-blue-100", text: "text-blue-600" },
    },
    {
      label: "Hours Played",
      value: stats.hoursPlayed,
      icon: Clock,
      color: { bg: "bg-green-100", text: "text-green-600" },
    },
    {
      label: "Favorite Venues",
      value: stats.favoriteVenues,
      icon: Bookmark,
      color: { bg: "bg-purple-100", text: "text-purple-600" },
    },
    {
      label: "Achievements",
      value: stats.achievements,
      icon: TrendingUp,
      color: { bg: "bg-orange-100", text: "text-orange-600" },
    },
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-screen-2xl">
        <DashboardHeader user={user} />

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCardsData.map((stat, i) => (
            <StatCard
              key={i}
              icon={stat.icon}
              label={stat.label}
              value={stat.value}
              colorClass={stat.color}
              isLoading={isLoading}
            />
          ))}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Left Column (Main content) */}
          <div className="lg:col-span-3">
            {/* New Booking Widget */}
            <BookingWidget />

            {/* Nearby Venues */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-800">
                  Venues Near You
                </h2>
                <Link
                  to="/venues"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                >
                  View all <ChevronRight className="h-5 w-5 ml-1" />
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {mockNearbyVenues.map((venue) => (
                  <NearbyVenueCard key={venue.id} venue={venue} />
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (Side content) */}
          <div className="lg:col-span-2 space-y-8">
            {/* Upcoming Bookings */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100/80">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-slate-800">Upcoming</h2>
                <Link
                  to="/bookings"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                >
                  All bookings <ChevronRight className="h-5 w-5 ml-1" />
                </Link>
              </div>
              <div className="space-y-4">
                {isLoading ? (
                  Array.from({ length: 2 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-24 bg-slate-100 rounded-2xl animate-pulse"
                    ></div>
                  ))
                ) : upcomingBookings.length > 0 ? (
                  upcomingBookings.map((booking) => (
                    <UpcomingBookingCard key={booking.id} booking={booking} />
                  ))
                ) : (
                  <p className="text-center py-8 text-slate-500">
                    No upcoming bookings.
                  </p>
                )}
              </div>
            </div>

            {/* Personal Calendar */}
            <div className="bg-white p-4 rounded-2xl shadow-md border border-slate-100/80">
              <div className="p-2 border-b border-slate-200 mb-2">
                <h2 className="text-xl font-bold text-slate-800">
                  Your Calendar
                </h2>
              </div>
              <FullCalendar
                plugins={[dayGridPlugin, interactionPlugin]}
                initialView="dayGridMonth"
                height={400}
                headerToolbar={{
                  left: "prev",
                  center: "title",
                  right: "next today",
                }}
                events={calendarEvents}
                firstDay={1}
                dayMaxEvents={true}
                eventDisplay="block"
                dayHeaderFormat={{ weekday: "short" }}
                titleFormat={{ month: "short", year: "numeric" }}
                eventClassNames="cursor-pointer text-white font-medium text-xs p-1 border-none rounded-md"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerHomePage;
