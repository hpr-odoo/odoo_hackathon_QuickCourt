import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  initializeAllDummyData,
  getDummyVenues,
  getDummyCourts,
  getDummySports,
} from "../../utils/dummyData";

const CourtManagementPage = () => {
  const [venues, setVenues] = useState([]);
  const [courts, setCourts] = useState([]);
  const [sports, setSports] = useState([]);
  const [vid, setVid] = useState("");
  const [form, setForm] = useState({
    name: "",
    sport: "",
    monFri: [{ startTiming: "06:00", endTiming: "22:00", price: 500 }],
    satSun: [{ startTiming: "06:00", endTiming: "22:00", price: 600 }],
    holiday: [{ startTiming: "06:00", endTiming: "22:00", price: 700 }],
  });

  useEffect(() => {
    // Initialize dummy data on first load
    initializeAllDummyData();

    // Load dummy data from localStorage
    const storedVenues = getDummyVenues();
    const storedSports = getDummySports();

    setVenues(storedVenues);
    setSports(storedSports);

    // Auto-select first venue if available
    if (storedVenues.length > 0) {
      const firstVid = storedVenues[0]._id;
      setVid(firstVid);
      loadCourts(firstVid);
    }
  }, []);

  const loadCourts = (venueId) => {
    setVid(venueId);

    // Load courts from localStorage dummy data
    const storedCourts = getDummyCourts();
    const filteredCourts = storedCourts.filter(
      (court) => court.vid === venueId
    );
    setCourts(filteredCourts);
  };

  const createCourt = (e) => {
    e.preventDefault();

    if (!form.name || !form.sport || !vid) {
      toast.error("Please fill all required fields");
      return;
    }

    // Generate new court ID
    const newCourt = {
      _id: `court_${Date.now()}`,
      name: form.name,
      vid: vid,
      sport: form.sport,
      monFri: form.monFri,
      satSun: form.satSun,
      holiday: form.holiday,
    };

    // Add to localStorage
    const storedCourts = JSON.parse(
      localStorage.getItem("quickcourt_dummy_courts") || "[]"
    );
    storedCourts.push(newCourt);
    localStorage.setItem(
      "quickcourt_dummy_courts",
      JSON.stringify(storedCourts)
    );

    toast.success("Court created");

    // Reset form
    setForm({
      name: "",
      sport: "",
      monFri: [{ startTiming: "06:00", endTiming: "22:00", price: 500 }],
      satSun: [{ startTiming: "06:00", endTiming: "22:00", price: 600 }],
      holiday: [{ startTiming: "06:00", endTiming: "22:00", price: 700 }],
    });

    // Reload courts for current venue
    loadCourts(vid);
  };

  const updateCourt = (cid, updates) => {
    // Update court in localStorage
    const storedCourts = JSON.parse(
      localStorage.getItem("quickcourt_dummy_courts") || "[]"
    );
    const updatedCourts = storedCourts.map((court) =>
      court._id === cid ? { ...court, ...updates } : court
    );
    localStorage.setItem(
      "quickcourt_dummy_courts",
      JSON.stringify(updatedCourts)
    );

    toast.success("Court updated");
    loadCourts(vid);
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold mb-6">Court Management</h1>

      <div className="mb-4">
        <label className="block font-medium mb-1">Select Venue</label>
        <select
          className="border p-3 rounded w-full"
          value={vid}
          onChange={(e) => loadCourts(e.target.value)}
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
          <form
            onSubmit={createCourt}
            className="space-y-3 border p-4 rounded mb-6"
          >
            <h2 className="font-semibold">Add New Court</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <input
                className="border p-2 rounded"
                placeholder="Court Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              <select
                className="border p-2 rounded"
                value={form.sport}
                onChange={(e) => setForm({ ...form, sport: e.target.value })}
              >
                <option value="">-- Select Sport --</option>
                {sports.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <input
                className="border p-2 rounded"
                placeholder="Mon-Fri price"
                type="number"
                value={form.monFri[0].price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    monFri: [
                      { ...form.monFri[0], price: Number(e.target.value) },
                    ],
                  })
                }
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                className="border p-2 rounded"
                placeholder="Sat-Sun price"
                type="number"
                value={form.satSun[0].price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    satSun: [
                      { ...form.satSun[0], price: Number(e.target.value) },
                    ],
                  })
                }
              />
              <input
                className="border p-2 rounded"
                placeholder="Holiday price"
                type="number"
                value={form.holiday[0].price}
                onChange={(e) =>
                  setForm({
                    ...form,
                    holiday: [
                      { ...form.holiday[0], price: Number(e.target.value) },
                    ],
                  })
                }
              />
            </div>
            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded"
            >
              Create Court
            </button>
          </form>

          <div>
            <h2 className="font-semibold mb-2">Existing Courts</h2>
            <div className="grid gap-3">
              {courts.map((c) => (
                <div
                  key={c._id}
                  className="border rounded p-3 flex items-center justify-between"
                >
                  <div>
                    <div className="font-medium">{c.name}</div>
                    <div className="text-sm text-gray-500">{c.sport}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="px-3 py-1 border rounded"
                      onClick={() =>
                        updateCourt(c._id, {
                          name: prompt("New name", c.name) || c.name,
                        })
                      }
                    >
                      Edit
                    </button>
                    {/* For delete, we have soft delete commented in backend; skipping real delete here */}
                  </div>
                </div>
              ))}
              {courts.length === 0 && (
                <div className="text-gray-500">No courts yet</div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CourtManagementPage;
