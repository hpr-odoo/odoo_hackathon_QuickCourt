import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  initializeAllDummyData,
  getDummyVenues,
  getDummyCourts,
  getDummyTimeSlots,
} from "../../utils/dummyData";

const TimeSlotManagementPage = () => {
  const [venues, setVenues] = useState([]);
  const [vid, setVid] = useState("");
  const [activeSlots, setActiveSlots] = useState([]);
  const [newSlot, setNewSlot] = useState({
    courtId: "",
    date: "",
    startTiming: "",
    endTiming: "",
  });

  useEffect(() => {
    // Initialize dummy data
    initializeAllDummyData();

    // Load venues from localStorage
    const storedVenues = getDummyVenues();
    setVenues(storedVenues);

    // Auto-select first venue
    if (storedVenues.length > 0) {
      const firstVid = storedVenues[0]._id;
      setVid(firstVid);
      fetchActiveSlots(firstVid);
    }
  }, []);

  const fetchActiveSlots = (venueId) => {
    setVid(venueId);

    // Load time slots from localStorage for selected venue
    const storedSlots = getDummyTimeSlots();
    const filteredSlots = storedSlots.filter((slot) => slot.vid === venueId);
    setActiveSlots(filteredSlots);
  };

  const createTimeSlot = (e) => {
    e.preventDefault();

    if (
      !newSlot.courtId ||
      !newSlot.date ||
      !newSlot.startTiming ||
      !newSlot.endTiming
    ) {
      toast.error("Please fill all fields");
      return;
    }

    const newTimeSlot = {
      _id: `slot_${Date.now()}`,
      vid: vid,
      courtId: newSlot.courtId,
      date: newSlot.date,
      startTiming: newSlot.startTiming,
      endTiming: newSlot.endTiming,
      status: "available",
    };

    // Add to localStorage
    const storedSlots = JSON.parse(
      localStorage.getItem("quickcourt_dummy_timeslots") || "[]"
    );
    storedSlots.push(newTimeSlot);
    localStorage.setItem(
      "quickcourt_dummy_timeslots",
      JSON.stringify(storedSlots)
    );

    toast.success("Time slot created");

    // Reset form
    setNewSlot({
      courtId: "",
      date: "",
      startTiming: "",
      endTiming: "",
    });

    // Refresh slots
    fetchActiveSlots(vid);
  };

  const deleteTimeSlot = (slotId) => {
    const storedSlots = JSON.parse(
      localStorage.getItem("quickcourt_dummy_timeslots") || "[]"
    );
    const updatedSlots = storedSlots.filter((slot) => slot._id !== slotId);
    localStorage.setItem(
      "quickcourt_dummy_timeslots",
      JSON.stringify(updatedSlots)
    );

    toast.success("Time slot deleted");
    fetchActiveSlots(vid);
  };

  // Get courts for selected venue
  const getVenueCourts = () => {
    if (!vid) return [];
    const storedCourts = getDummyCourts();
    return storedCourts.filter((court) => court.vid === vid);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">Time Slot Management</h1>

      <div className="mb-4">
        <label className="block font-medium mb-1">Select Venue</label>
        <select
          className="border p-3 rounded w-full"
          value={vid}
          onChange={(e) => fetchActiveSlots(e.target.value)}
        >
          <option value="">-- Select --</option>
          {venues.map((v) => (
            <option key={v._id} value={v._id}>
              {v.name}
            </option>
          ))}
        </select>
      </div>

      {vid && (
        <>
          {/* Create Time Slot Form */}
          <form
            onSubmit={createTimeSlot}
            className="bg-white border rounded p-4 mb-6"
          >
            <h2 className="font-semibold mb-3">Create New Time Slot</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              <select
                className="border p-2 rounded"
                value={newSlot.courtId}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, courtId: e.target.value })
                }
              >
                <option value="">-- Select Court --</option>
                {getVenueCourts().map((court) => (
                  <option key={court._id} value={court._id}>
                    {court.name} ({court.sport})
                  </option>
                ))}
              </select>
              <input
                type="date"
                className="border p-2 rounded"
                value={newSlot.date}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, date: e.target.value })
                }
              />
              <input
                type="time"
                className="border p-2 rounded"
                placeholder="Start Time"
                value={newSlot.startTiming}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, startTiming: e.target.value })
                }
              />
              <input
                type="time"
                className="border p-2 rounded"
                placeholder="End Time"
                value={newSlot.endTiming}
                onChange={(e) =>
                  setNewSlot({ ...newSlot, endTiming: e.target.value })
                }
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded mt-3"
            >
              Create Time Slot
            </button>
          </form>

          {/* Available Slots */}
          <div className="bg-white rounded border p-4">
            <h2 className="font-semibold mb-3">Available Time Slots</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeSlots.map((s) => (
                <div key={s._id} className="border rounded p-3">
                  <div className="text-sm text-gray-600">
                    Court: {s.courtId}
                  </div>
                  <div className="text-sm">
                    Date: {new Date(s.date).toLocaleDateString()}
                  </div>
                  <div className="text-sm">
                    {s.startTiming} - {s.endTiming}
                  </div>
                  <div className="text-xs text-green-600 mt-1">
                    Status: {s.status}
                  </div>
                  <button
                    className="text-red-600 text-xs mt-2 hover:underline"
                    onClick={() => deleteTimeSlot(s._id)}
                  >
                    Delete
                  </button>
                </div>
              ))}
              {activeSlots.length === 0 && (
                <div className="text-gray-500">No time slots available</div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TimeSlotManagementPage;
