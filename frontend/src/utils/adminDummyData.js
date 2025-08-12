// Admin dashboard dummy data with Indian context
export const initializeAdminDummyData = () => {
  // Dummy users data (Indian names and cities)
  const dummyUsers = [
    {
      _id: "user1",
      name: "Rahul Sharma",
      email: "rahul.sharma@gmail.com",
      city: "Mumbai",
      registeredAt: "2024-01-15",
      status: "active",
    },
    {
      _id: "user2",
      name: "Priya Patel",
      email: "priya.patel@gmail.com",
      city: "Delhi",
      registeredAt: "2024-02-20",
      status: "active",
    },
    {
      _id: "user3",
      name: "Amit Kumar",
      email: "amit.kumar@gmail.com",
      city: "Bangalore",
      registeredAt: "2024-03-10",
      status: "active",
    },
    {
      _id: "user4",
      name: "Sneha Gupta",
      email: "sneha.gupta@gmail.com",
      city: "Pune",
      registeredAt: "2024-04-05",
      status: "active",
    },
    {
      _id: "user5",
      name: "Vikram Singh",
      email: "vikram.singh@gmail.com",
      city: "Chennai",
      registeredAt: "2024-05-12",
      status: "active",
    },
    {
      _id: "user6",
      name: "Kavya Reddy",
      email: "kavya.reddy@gmail.com",
      city: "Hyderabad",
      registeredAt: "2024-06-18",
      status: "inactive",
    },
  ];

  // Dummy facility owners (Indian names and locations)
  const dummyFacilityOwners = [
    {
      _id: "owner1",
      name: "Rajesh Agarwal",
      email: "rajesh@sportsworld.com",
      businessName: "Sports World Mumbai",
      city: "Mumbai",
      status: "approved",
    },
    {
      _id: "owner2",
      name: "Deepak Joshi",
      email: "deepak@playtime.com",
      businessName: "PlayTime Sports Delhi",
      city: "Delhi",
      status: "approved",
    },
    {
      _id: "owner3",
      name: "Manoj Tiwari",
      email: "manoj@courtking.com",
      businessName: "Court King Bangalore",
      city: "Bangalore",
      status: "pending",
    },
    {
      _id: "owner4",
      name: "Sanjay Kulkarni",
      email: "sanjay@gamezone.com",
      businessName: "Game Zone Pune",
      city: "Pune",
      status: "approved",
    },
    {
      _id: "owner5",
      name: "Arjun Nair",
      email: "arjun@sportshub.com",
      businessName: "Sports Hub Chennai",
      city: "Chennai",
      status: "pending",
    },
  ];

  // Dummy bookings data
  const dummyBookings = [
    {
      _id: "book1",
      userId: "user1",
      venueId: "venue1",
      sport: "Badminton",
      date: "2024-08-10",
      amount: 800,
      status: "completed",
    },
    {
      _id: "book2",
      userId: "user2",
      venueId: "venue2",
      sport: "Tennis",
      date: "2024-08-11",
      amount: 1200,
      status: "completed",
    },
    {
      _id: "book3",
      userId: "user3",
      venueId: "venue1",
      sport: "Badminton",
      date: "2024-08-12",
      amount: 800,
      status: "upcoming",
    },
    {
      _id: "book4",
      userId: "user4",
      venueId: "venue3",
      sport: "Basketball",
      date: "2024-08-12",
      amount: 600,
      status: "completed",
    },
    {
      _id: "book5",
      userId: "user5",
      venueId: "venue2",
      sport: "Football",
      date: "2024-08-13",
      amount: 1000,
      status: "upcoming",
    },
    {
      _id: "book6",
      userId: "user1",
      venueId: "venue1",
      sport: "Cricket",
      date: "2024-08-14",
      amount: 1500,
      status: "upcoming",
    },
  ];

  // Dummy venues/facilities for approval
  const dummyPendingFacilities = [
    {
      _id: "facility1",
      ownerName: "Manoj Tiwari",
      businessName: "Court King Bangalore",
      address: "MG Road, Bangalore, Karnataka",
      city: "Bangalore",
      phone: "+91 9876543210",
      email: "manoj@courtking.com",
      sports: ["Badminton", "Tennis", "Table Tennis"],
      description:
        "Premium indoor sports facility with AC courts and modern amenities",
      photos: ["court1.jpg", "court2.jpg", "facility.jpg"],
      submittedAt: "2024-08-05",
      status: "pending",
    },
    {
      _id: "facility2",
      ownerName: "Arjun Nair",
      businessName: "Sports Hub Chennai",
      address: "Anna Nagar, Chennai, Tamil Nadu",
      city: "Chennai",
      phone: "+91 9876543211",
      email: "arjun@sportshub.com",
      sports: ["Football", "Basketball", "Cricket"],
      description: "Outdoor sports complex with natural turf and floodlights",
      photos: ["ground1.jpg", "ground2.jpg", "clubhouse.jpg"],
      submittedAt: "2024-08-08",
      status: "pending",
    },
    {
      _id: "facility3",
      ownerName: "Rekha Sharma",
      businessName: "Fitness First Jaipur",
      address: "Pink City Mall, Jaipur, Rajasthan",
      city: "Jaipur",
      phone: "+91 9876543212",
      email: "rekha@fitnessfirst.com",
      sports: ["Squash", "Badminton", "Gym"],
      description: "Multi-sport facility with fitness center and wellness spa",
      photos: ["squash.jpg", "gym.jpg", "spa.jpg"],
      submittedAt: "2024-08-10",
      status: "pending",
    },
  ];

  // Chart data for booking trends
  const bookingTrends = [
    { month: "Jan", bookings: 120, earnings: 96000 },
    { month: "Feb", bookings: 150, earnings: 120000 },
    { month: "Mar", bookings: 180, earnings: 144000 },
    { month: "Apr", bookings: 200, earnings: 160000 },
    { month: "May", bookings: 170, earnings: 136000 },
    { month: "Jun", bookings: 220, earnings: 176000 },
    { month: "Jul", bookings: 250, earnings: 200000 },
    { month: "Aug", bookings: 280, earnings: 224000 },
  ];

  // User registration trends
  const userRegistrationTrends = [
    { month: "Jan", users: 45 },
    { month: "Feb", users: 52 },
    { month: "Mar", users: 38 },
    { month: "Apr", users: 65 },
    { month: "May", users: 58 },
    { month: "Jun", users: 72 },
    { month: "Jul", users: 68 },
    { month: "Aug", users: 75 },
  ];

  // Facility approval trends
  const facilityApprovalTrends = [
    { month: "Jan", approved: 8, rejected: 2 },
    { month: "Feb", approved: 12, rejected: 3 },
    { month: "Mar", approved: 6, rejected: 1 },
    { month: "Apr", approved: 15, rejected: 4 },
    { month: "May", approved: 10, rejected: 2 },
    { month: "Jun", approved: 18, rejected: 5 },
    { month: "Jul", approved: 14, rejected: 3 },
    { month: "Aug", approved: 11, rejected: 2 },
  ];

  // Most active sports
  const mostActiveSports = [
    { sport: "Badminton", bookings: 850, percentage: 35 },
    { sport: "Tennis", bookings: 620, percentage: 25 },
    { sport: "Football", bookings: 485, percentage: 20 },
    { sport: "Cricket", bookings: 290, percentage: 12 },
    { sport: "Basketball", bookings: 195, percentage: 8 },
  ];

  // Save all data to localStorage
  localStorage.setItem("admin_dummy_users", JSON.stringify(dummyUsers));
  localStorage.setItem(
    "admin_dummy_facility_owners",
    JSON.stringify(dummyFacilityOwners)
  );
  localStorage.setItem("admin_dummy_bookings", JSON.stringify(dummyBookings));
  localStorage.setItem(
    "admin_dummy_pending_facilities",
    JSON.stringify(dummyPendingFacilities)
  );
  localStorage.setItem(
    "admin_dummy_booking_trends",
    JSON.stringify(bookingTrends)
  );
  localStorage.setItem(
    "admin_dummy_user_registration_trends",
    JSON.stringify(userRegistrationTrends)
  );
  localStorage.setItem(
    "admin_dummy_facility_approval_trends",
    JSON.stringify(facilityApprovalTrends)
  );
  localStorage.setItem(
    "admin_dummy_most_active_sports",
    JSON.stringify(mostActiveSports)
  );

  console.log("✅ Admin dummy data initialized");
};

// Helper functions to get admin data
export const getAdminUsers = () =>
  JSON.parse(localStorage.getItem("admin_dummy_users") || "[]");
export const getAdminFacilityOwners = () =>
  JSON.parse(localStorage.getItem("admin_dummy_facility_owners") || "[]");
export const getAdminBookings = () =>
  JSON.parse(localStorage.getItem("admin_dummy_bookings") || "[]");
export const getAdminPendingFacilities = () =>
  JSON.parse(localStorage.getItem("admin_dummy_pending_facilities") || "[]");
export const getAdminBookingTrends = () =>
  JSON.parse(localStorage.getItem("admin_dummy_booking_trends") || "[]");
export const getAdminUserRegistrationTrends = () =>
  JSON.parse(
    localStorage.getItem("admin_dummy_user_registration_trends") || "[]"
  );
export const getAdminFacilityApprovalTrends = () =>
  JSON.parse(
    localStorage.getItem("admin_dummy_facility_approval_trends") || "[]"
  );
export const getAdminMostActiveSports = () =>
  JSON.parse(localStorage.getItem("admin_dummy_most_active_sports") || "[]");

// Helper function to approve/reject facilities
export const updateFacilityStatus = (facilityId, status, comments = "") => {
  const facilities = getAdminPendingFacilities();
  const updatedFacilities = facilities.map((facility) =>
    facility._id === facilityId
      ? { ...facility, status, comments, reviewedAt: new Date().toISOString() }
      : facility
  );
  localStorage.setItem(
    "admin_dummy_pending_facilities",
    JSON.stringify(updatedFacilities)
  );
  return updatedFacilities;
};
