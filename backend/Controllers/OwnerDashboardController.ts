import { Request, Response } from "express";
import { bookingModel } from "../Models/Booking";
import { venueModel } from "../Models/Venue";
// import { courtModel } from "../Models/Court";
import { ownerModel } from "../Models/Owner";
import { DataResponse, StandardResponse } from "../Types/GeneralTypes";
// import { Types } from "mongoose";

// Get owner dashboard analytics
const getOwnerDashboard = async (req: Request, res: Response) => {
  try {
    const { email } = req.body;

    if (!email) {
      const response: StandardResponse = {
        message: "Email is required",
        success: false,
      };
      return res.status(400).json(response);
    }

    // Find owner and populate venues
    const owner = await ownerModel
      .findOne({ email })
      .populate("myVenues")
      .populate("myCourts")
      .lean();

    if (!owner) {
      const response: StandardResponse = {
        message: "Owner not found",
        success: false,
      };
      return res.status(404).json(response);
    }

    const ownerVenueIds = owner.myVenues.map((venue: any) => venue._id);
    const ownerCourtIds = owner.myCourts.map((court: any) => court._id);

    // Get current date for calculations
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfWeek = new Date(now.setDate(now.getDate() - now.getDay()));

    // Get all bookings for owner's venues
    const allBookings = await bookingModel
      .find({
        "schedule.timing.venue.vid": { $in: ownerVenueIds },
        bookingStatus: "CONFIRMED",
      })
      .populate("user", "fullName email")
      .lean();

    // Calculate KPIs
    const totalBookings = allBookings.length;

    // Today's bookings
    const todaysBookings = allBookings.filter((booking: any) => {
      return booking.schedule.some((sched: any) => {
        const schedDate = new Date(sched.date);
        return (
          schedDate >= startOfToday &&
          schedDate < new Date(startOfToday.getTime() + 24 * 60 * 60 * 1000)
        );
      });
    }).length;

    // This week's bookings
    const weeklyBookings = allBookings.filter((booking: any) => {
      return booking.schedule.some((sched: any) => {
        const schedDate = new Date(sched.date);
        return schedDate >= startOfWeek;
      });
    }).length;

    // This month's bookings
    const monthlyBookings = allBookings.filter((booking: any) => {
      return booking.schedule.some((sched: any) => {
        const schedDate = new Date(sched.date);
        return schedDate >= startOfMonth;
      });
    }).length;

    // Active courts count
    const activeCourts = ownerCourtIds.length;

    // Simulated earnings (based on bookings)
    const basePrice = 500; // Base price per booking
    const monthlyEarnings = monthlyBookings * basePrice;
    const weeklyEarnings = weeklyBookings * basePrice;
    const dailyEarnings = todaysBookings * basePrice;

    // Booking trends for charts (last 30 days)
    const last30Days = [];
    for (let i = 29; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const startOfDay = new Date(
        date.getFullYear(),
        date.getMonth(),
        date.getDate()
      );
      const endOfDay = new Date(startOfDay.getTime() + 24 * 60 * 60 * 1000);

      const dayBookings = allBookings.filter((booking: any) => {
        return booking.schedule.some((sched: any) => {
          const schedDate = new Date(sched.date);
          return schedDate >= startOfDay && schedDate < endOfDay;
        });
      }).length;

      last30Days.push({
        date: startOfDay.toISOString().split("T")[0],
        bookings: dayBookings,
        earnings: dayBookings * basePrice,
      });
    }

    // Peak hours analysis
    const hourlyBookings = new Array(24).fill(0);
    allBookings.forEach((booking: any) => {
      booking.schedule.forEach((sched: any) => {
        sched.timing.forEach((time: any) => {
          const startHour = parseInt(time.timeslot.startTiming.split(":")[0]);
          hourlyBookings[startHour]++;
        });
      });
    });

    const peakHours = hourlyBookings.map((count, hour) => ({
      hour: `${hour.toString().padStart(2, "0")}:00`,
      bookings: count,
    }));

    // Weekly trends (last 7 weeks)
    const weeklyTrends = [];
    for (let i = 6; i >= 0; i--) {
      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - i * 7 - weekStart.getDay());
      const weekEnd = new Date(weekStart);
      weekEnd.setDate(weekEnd.getDate() + 6);

      const weekBookings = allBookings.filter((booking: any) => {
        return booking.schedule.some((sched: any) => {
          const schedDate = new Date(sched.date);
          return schedDate >= weekStart && schedDate <= weekEnd;
        });
      }).length;

      weeklyTrends.push({
        week: `Week ${7 - i}`,
        bookings: weekBookings,
        earnings: weekBookings * basePrice,
      });
    }

    // Venue-wise booking distribution
    const venueBookings = ownerVenueIds.map((venueId: any) => {
      const venue = owner.myVenues.find(
        (v: any) => v._id.toString() === venueId.toString()
      );
      const bookingCount = allBookings.filter((booking: any) => {
        return booking.schedule.some((sched: any) =>
          sched.timing.some((time: any) =>
            time.venue.some((v: any) => v.vid.toString() === venueId.toString())
          )
        );
      }).length;

      return {
        venueName: venue?.name || "Unknown Venue",
        bookings: bookingCount,
        earnings: bookingCount * basePrice,
      };
    });

    const dashboardData = {
      kpis: {
        totalBookings,
        todaysBookings,
        weeklyBookings,
        monthlyBookings,
        activeCourts,
        activeVenues: ownerVenueIds.length,
        monthlyEarnings,
        weeklyEarnings,
        dailyEarnings,
      },
      charts: {
        dailyTrends: last30Days,
        weeklyTrends,
        peakHours,
        venueDistribution: venueBookings,
      },
      recentBookings: allBookings.slice(0, 10), // Latest 10 bookings
    };

    const response: DataResponse = {
      message: "Owner dashboard data retrieved successfully",
      success: true,
      data: dashboardData,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Get owner dashboard error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};

// Get detailed booking analytics for a specific venue
const getVenueAnalytics = async (req: Request, res: Response) => {
  try {
    const { email, venueId } = req.body;

    if (!email || !venueId) {
      const response: StandardResponse = {
        message: "Email and venue ID are required",
        success: false,
      };
      return res.status(400).json(response);
    }

    // Verify owner owns this venue
    const owner = await ownerModel
      .findOne({
        email,
        myVenues: { $in: [venueId] },
      })
      .lean();

    if (!owner) {
      const response: StandardResponse = {
        message: "Venue not found or not owned by this user",
        success: false,
      };
      return res.status(404).json(response);
    }

    // Get venue details
    const venue = await venueModel.findById(venueId).populate("cid").lean();

    // Get bookings for this venue
    const venueBookings = await bookingModel
      .find({
        "schedule.timing.venue.vid": venueId,
        bookingStatus: "CONFIRMED",
      })
      .populate("user", "fullName email")
      .lean();

    // Calculate venue-specific analytics
    const totalRevenue = venueBookings.length * 500; // Simulated
    const averageBookingsPerDay = venueBookings.length / 30; // Last 30 days estimate

    const venueAnalytics = {
      venue: {
        id: venue?._id,
        name: venue?.name,
        totalCourts: venue?.cid?.length || 0,
      },
      analytics: {
        totalBookings: venueBookings.length,
        totalRevenue,
        averageBookingsPerDay: Math.round(averageBookingsPerDay * 100) / 100,
      },
      bookings: venueBookings.slice(0, 20), // Latest 20 bookings
    };

    const response: DataResponse = {
      message: "Venue analytics retrieved successfully",
      success: true,
      data: venueAnalytics,
    };

    return res.status(200).json(response);
  } catch (error) {
    console.error("Get venue analytics error:", error);
    const response: StandardResponse = {
      message: "Server error",
      success: false,
    };
    return res.status(500).json(response);
  }
};

export { getOwnerDashboard, getVenueAnalytics };
