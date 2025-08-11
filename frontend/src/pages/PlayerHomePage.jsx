import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
// FullCalendar
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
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
} from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Mock data for dashboard
const mockUserBookings = [
  {
    id: 1,
    venue: "SBR Badminton",
    location: "Vaishnodevi Cir",
    date: "2025-08-15",
    time: "10:00 AM",
    sport: "Badminton",
    status: "pending",
    players: 4,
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
    venue: "Phoenix Sports Club",
    location: "Satellite",
    date: "2025-08-18",
    time: "7:00 AM",
    sport: "Cricket",
    status: "pending",
    players: 11,
    image: "/assets/cricket.png",
  },
];

const mockNearbyVenues = [
  {
    id: 1,
    name: "SBR Badminton",
    location: "Vaishnodevi Cir",
    rating: 4.5,
    distance: "1.2 km",
    price: 800,
    image: "/assets/badminton.jpg",
    availability: "Available",
  },
  {
    id: 2,
    name: "Premier Football Arena",
    location: "Shilaj",
    rating: 4.7,
    distance: "2.1 km",
    price: 1200,
    image: "/assets/football.jpg",
    availability: "2 slots left",
  },
  {
    id: 3,
    name: "AquaFit Swimming",
    location: "Bodakdev",
    rating: 4.6,
    distance: "1.8 km",
    price: 500,
    image: "/assets/swimming.jpg",
    availability: "Available",
  },
];

const mockCalendarEvents = [
  { date: "2025-08-15", event: "Badminton at SBR", time: "10:00 AM" },
  { date: "2025-08-18", event: "Cricket Match", time: "7:00 AM" },
  { date: "2025-08-22", event: "Tennis Practice", time: "6:00 PM" },
];

// Loading skeleton component
const StatCardSkeleton = () => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 animate-pulse">
    <div className="flex items-center">
      <div className="p-3 bg-gray-200 rounded-lg">
        <div className="h-6 w-6 bg-gray-300 rounded"></div>
      </div>
      <div className="ml-4 flex-1">
        <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
        <div className="h-6 bg-gray-200 rounded w-16"></div>
      </div>
    </div>
  </div>
);

const PlayerHomePage = () => {
  const { user } = useAuth();
  const [currentDate] = useState(new Date());
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [stats, setStats] = useState({
    totalBookings: 0,
    hoursPlayed: 0,
    favoriteVenues: 0,
    newAchievements: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading stats
  useEffect(() => {
    const timer = setTimeout(() => {
      setStats({
        totalBookings: 15,
        hoursPlayed: 42,
        favoriteVenues: 8,
        newAchievements: 3,
      });
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  // Helpers to build calendar events from mock data
  const to24h = (time12h) => {
    if (!time12h) return "00:00";
    const [time, modifier] = time12h.split(" ");
    let [hours, minutes] = time.split(":");
    if (hours === "12") hours = "00";
    if (modifier?.toUpperCase() === "PM")
      hours = String(parseInt(hours, 10) + 12).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const combineDateTime = (dateStr, timeStr) => {
    try {
      const t = to24h(timeStr);
      return `${dateStr}T${t}:00`;
    } catch {
      return dateStr;
    }
  };

  // Simulate loading calendar events from an API
  useEffect(() => {
    const timer = setTimeout(() => {
      const bookingEvents = mockUserBookings.map((b) => ({
        id: `booking-${b.id}`,
        title: `${b.sport} • ${b.venue}`,
        start: combineDateTime(b.date, b.time),
        allDay: false,
        extendedProps: {
          location: b.location,
          status: b.status,
          players: b.players,
        },
      }));
      const reminderEvents = mockCalendarEvents.map((e, i) => ({
        id: `reminder-${i}`,
        title: e.event,
        start: combineDateTime(e.date, e.time),
        allDay: false,
        extendedProps: { type: "reminder" },
      }));
      setCalendarEvents([...bookingEvents, ...reminderEvents]);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  const quickActions = [
    {
      title: "Book a Venue",
      description: "Find and book nearby sports venues",
      icon: Building2,
      link: "/venues",
      color: "bg-blue-500",
    },
    {
      title: "Find Players",
      description: "Connect with other sports enthusiasts",
      icon: Users,
      link: "/players",
      color: "bg-green-500",
    },
    {
      title: "My Bookings",
      description: "View and manage your bookings",
      icon: Calendar,
      link: "/bookings",
      color: "bg-purple-500",
    },
    {
      title: "Browse Sports",
      description: "Explore different sports categories",
      icon: Activity,
      link: "/sports",
      color: "bg-orange-500",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-10">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 tracking-tight">
                Welcome back, {user?.fullName?.split(" ")[0] || "Player"}
              </h1>
              <p className="text-base md:text-lg text-gray-600 font-medium">
                {formatDate(currentDate)}
              </p>
            </div>
            <div className="mt-4 sm:mt-0">
              <Link
                to="/venues"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200 shadow-sm hover:shadow-md"
              >
                <Plus className="h-5 w-5 mr-2" />
                Quick Book
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {isLoading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <StatCardSkeleton key={index} />
            ))
          ) : (
            <>
              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-3 bg-blue-100 rounded-xl">
                    <Calendar className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Total Bookings
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.totalBookings}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-3 bg-green-100 rounded-xl">
                    <Clock className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Hours Played
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.hoursPlayed}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-3 bg-purple-100 rounded-xl">
                    <Bookmark className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Favorite Venues
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.favoriteVenues}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
                <div className="flex items-center">
                  <div className="p-3 bg-orange-100 rounded-xl">
                    <TrendingUp className="h-6 w-6 text-orange-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">
                      Achievements
                    </p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.newAchievements}
                    </p>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-10">
          {/* Recent Bookings */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-gray-900">
                    Recent Bookings
                  </h2>
                  <Link
                    to="/bookings"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
                  >
                    View all <ChevronRight className="h-4 w-4 ml-1" />
                  </Link>
                </div>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockUserBookings.map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors duration-200 group"
                    >
                      <img
                        src={booking.image}
                        alt={booking.sport}
                        className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                      />
                      <div className="ml-4 flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-lg mb-1 truncate">
                          {booking.venue}
                        </h3>
                        <div className="flex flex-wrap items-center text-sm text-gray-600 gap-3">
                          <div className="flex items-center">
                            <MapPin className="h-4 w-4 mr-1 text-gray-400" />
                            {booking.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="h-4 w-4 mr-1 text-gray-400" />
                            {booking.date} at {booking.time}
                          </div>
                          {booking.players && (
                            <div className="flex items-center">
                              <Users className="h-4 w-4 mr-1 text-gray-400" />
                              {booking.players} players
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="text-right ml-4 flex-shrink-0">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                            booking.status === "pending"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {booking.status}
                        </span>
                        {booking.rating && (
                          <div className="flex items-center mt-2 justify-end">
                            <Star className="h-4 w-4 text-yellow-400 fill-current" />
                            <span className="text-sm text-gray-600 ml-1 font-medium">
                              {booking.rating}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Personal Calendar */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-gray-900">
                Personal Calendar
              </h2>
            </div>
            <div className="p-4">
              <div className="max-w-full">
                <FullCalendar
                  plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                  initialView="dayGridMonth"
                  height={380}
                  aspectRatio={1.2}
                  headerToolbar={{
                    left: "prev,next",
                    center: "title",
                    right: "today",
                  }}
                  events={calendarEvents}
                  eventTimeFormat={{
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  }}
                  firstDay={1}
                  dayMaxEvents={1}
                  selectable={true}
                  selectMirror={true}
                  eventDisplay="block"
                  dayHeaderFormat={{ weekday: "short" }}
                  titleFormat={{ month: "short", year: "numeric" }}
                  eventClassNames={(arg) => {
                    const status = arg.event.extendedProps?.status;
                    const base = [
                      "text-xs",
                      "rounded-sm",
                      "border",
                      "px-1",
                      "font-medium",
                    ];
                    if (status === "pending")
                      return [
                        ...base,
                        "bg-blue-50",
                        "border-blue-200",
                        "text-blue-700",
                      ];
                    if (status === "completed")
                      return [
                        ...base,
                        "bg-green-50",
                        "border-green-200",
                        "text-green-700",
                      ];
                    return [
                      ...base,
                      "bg-gray-50",
                      "border-gray-200",
                      "text-gray-700",
                    ];
                  }}
                  slotLabelFormat={{
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mb-10">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-200 group"
              >
                <div
                  className={`p-4 ${action.color} rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-200`}
                >
                  <action.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-lg">
                  {action.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {action.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        {/* Nearby Venues */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Venues Near You
            </h2>
            <Link
              to="/venues"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors duration-200"
            >
              Browse all <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockNearbyVenues.map((venue) => (
              <div
                key={venue.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative">
                  <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-40 object-cover"
                  />
                  <div className="absolute top-2 right-2 bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-xs font-semibold text-gray-800">
                    {venue.distance}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2 truncate">
                    {venue.name}
                  </h3>
                  <div className="flex items-center text-sm text-gray-600 mb-4">
                    <MapPin className="h-4 w-4 mr-1.5 text-gray-400" />
                    {venue.location}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="h-5 w-5 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-800 font-semibold ml-1">
                        {venue.rating}
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">
                        ₹{venue.price}
                        <span className="text-sm font-normal text-gray-500">
                          /hr
                        </span>
                      </p>
                    </div>
                  </div>
                  <Link
                    to={`/venues/${venue.id}`}
                    className="mt-4 w-full inline-flex items-center justify-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                  >
                    Book Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerHomePage;
