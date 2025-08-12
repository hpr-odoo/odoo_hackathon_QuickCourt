// Utility to initialize all dummy data for development
export const initializeAllDummyData = () => {
  // Dummy venues
  const dummyVenues = [
    { _id: "venue1", name: "Sports Complex", location: "Mumbai" },
    { _id: "venue2", name: "Recreation Center", location: "Vasai" },
    { _id: "venue3", name: "Athletic Club", location: "Gandhinagar" },
  ];

  // Dummy courts
  const dummyCourts = [
    { _id: "court1", name: "Court 1", vid: "venue1", sport: "BADMINTON" },
    { _id: "court2", name: "Court 2", vid: "venue1", sport: "TENNIS" },
    { _id: "court3", name: "Court 3", vid: "venue2", sport: "BASKETBALL" },
    { _id: "court4", name: "Court 4", vid: "venue3", sport: "FOOTBALL" },
  ];

  // Dummy sports
  const dummySports = [
    "BADMINTON",
    "TENNIS",
    "BASKETBALL",
    "FOOTBALL",
    "CRICKET",
  ];

  // Dummy time slots (current date)
  const today = new Date().toISOString().split("T")[0];
  const dummyTimeSlots = [
    {
      _id: "slot1",
      vid: "venue1",
      courtId: "court1",
      date: today,
      startTiming: "06:00",
      endTiming: "08:00",
      status: "available",
    },
    {
      _id: "slot2",
      vid: "venue1",
      courtId: "court1",
      date: today,
      startTiming: "08:00",
      endTiming: "10:00",
      status: "available",
    },
    {
      _id: "slot3",
      vid: "venue1",
      courtId: "court2",
      date: today,
      startTiming: "10:00",
      endTiming: "12:00",
      status: "available",
    },
    {
      _id: "slot4",
      vid: "venue2",
      courtId: "court3",
      date: today,
      startTiming: "14:00",
      endTiming: "16:00",
      status: "available",
    },
  ];

  // Save to localStorage
  localStorage.setItem("quickcourt_dummy_venues", JSON.stringify(dummyVenues));
  localStorage.setItem("quickcourt_dummy_courts", JSON.stringify(dummyCourts));
  localStorage.setItem("quickcourt_dummy_sports", JSON.stringify(dummySports));
  localStorage.setItem(
    "quickcourt_dummy_timeslots",
    JSON.stringify(dummyTimeSlots)
  );

  console.log("✅ Dummy data initialized in localStorage");
};

// Helper functions to get data
export const getDummyVenues = () =>
  JSON.parse(localStorage.getItem("quickcourt_dummy_venues") || "[]");
export const getDummyCourts = () =>
  JSON.parse(localStorage.getItem("quickcourt_dummy_courts") || "[]");
export const getDummySports = () =>
  JSON.parse(localStorage.getItem("quickcourt_dummy_sports") || "[]");
export const getDummyTimeSlots = () =>
  JSON.parse(localStorage.getItem("quickcourt_dummy_timeslots") || "[]");

// Helper to clear all dummy data
export const clearAllDummyData = () => {
  localStorage.removeItem("quickcourt_dummy_venues");
  localStorage.removeItem("quickcourt_dummy_courts");
  localStorage.removeItem("quickcourt_dummy_sports");
  localStorage.removeItem("quickcourt_dummy_timeslots");
  console.log("🗑️ All dummy data cleared from localStorage");
};
