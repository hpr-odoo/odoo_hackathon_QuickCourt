import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
// Import icons for a better UI
import {
  FiMapPin,
  FiClock,
  FiHeart,
  FiTag,
  FiUploadCloud,
  FiTrash2,
  FiPlus,
  FiLoader,
  FiSave,
  FiX,
} from "react-icons/fi";

const API = "https://quickcourt-is2k.onrender.com";
const authHeader = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("quickcourt_token") || ""}`,
});

const initialFormState = {
  name: "",
  address: "",
  city: "",
  about: "",
  operatingHours: "06:00-22:00",
  amenities: "",
  sports: [],
  location: [0, 0],
  picture: [],
  video: "",
  cid: [],
};

const FacilityManagementPage = () => {
  const navigate = useNavigate();
  // --- State Management ---
  const [sports, setSports] = useState([]);
  const [venues, setVenues] = useState([]);
  const [selectedVid, setSelectedVid] = useState("");
  const [form, setForm] = useState(initialFormState);
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // --- Data Fetching Effect ---
  useEffect(() => {
    (async () => {
      try {
        const [sportsRes, venuesRes] = await Promise.all([
          fetch(`${API}/sport/getAllSports`, {
            method: "POST",
            headers: authHeader(),
          }),
          fetch(`${API}/venue/getAllVenues`, {
            method: "POST",
            headers: authHeader(),
            body: JSON.stringify({}),
          }),
        ]);
        const sportsData = await sportsRes.json();
        const venuesData = await venuesRes.json();
        if (sportsData.success) setSports(sportsData.data || []);
        if (venuesData.success) setVenues(venuesData.data || []);
      } catch (err) {
        console.error(err);
        // toast.error("Failed to load initial data.");
      }
    })();
  }, []);

  const handleFileInput = async (files) => {
    const max = 3;
    const existingCount = form.picture.length;
    const allowedToAdd = max - existingCount;

    if (allowedToAdd <= 0) {
      toast.error(`You can only upload a maximum of ${max} photos.`);
      return;
    }

    const selected = Array.from(files).slice(0, allowedToAdd);

    const toBase64 = (file) =>
      new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

    try {
      const b64s = await Promise.all(selected.map(toBase64));
      setForm((f) => ({ ...f, picture: [...f.picture, ...b64s] }));
    } catch (err) {
      console.error("Error converting file to base64", err);
      toast.error("Could not process file upload.");
    }
  };

  const removeImage = (indexToRemove) => {
    setForm((f) => ({
      ...f,
      picture: f.picture.filter((_, index) => index !== indexToRemove),
    }));
  };

  const handleSportToggle = (sportName) => {
    setForm((f) => {
      const newSports = new Set(f.sports);
      if (newSports.has(sportName)) {
        newSports.delete(sportName);
      } else {
        newSports.add(sportName);
      }
      return { ...f, sports: Array.from(newSports) };
    });
  };

  const resetForm = () => {
    setSelectedVid("");
    setForm(initialFormState);
  };

  const onSelectVenue = (vid) => {
    if (!vid) {
      resetForm();
      return;
    }
    setSelectedVid(vid);
    const v = venues.find((x) => x._id === vid);
    if (v) {
      setForm({
        name: v.name || "",
        address: v.address || "",
        city: v.city || "",
        about: v.about || "",
        operatingHours: v.operatingHours || "06:00-22:00",
        amenities: Array.isArray(v.amenities)
          ? v.amenities.join(", ")
          : v.amenities || "",
        sports: v.sports || [],
        location:
          Array.isArray(v.location) && v.location.length === 2
            ? v.location
            : [0, 0],
        picture: v.picture || [],
        video: v.video || "",
        cid: v.cid || [],
      });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const endpoint = selectedVid
        ? `${API}/owner/vid/updateVenue`
        : `${API}/owner/vid/createVenue`;

      const amenitiesArray =
        typeof form.amenities === "string"
          ? form.amenities
              .split(",")
              .map((a) => a.trim())
              .filter(Boolean)
          : form.amenities;

      const payload = selectedVid
        ? { vid: selectedVid, ...form, amenities: amenitiesArray }
        : { ...form, amenities: amenitiesArray };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify(payload),
      });
      const data = await res.json();

      if (data.success) {
        toast.success(
          selectedVid
            ? "Venue updated successfully!"
            : "Venue created successfully!"
        );
        if (!selectedVid) {
          const created = data.data;
          if (created?._id) {
            setVenues((prev) => {
              // Avoid duplicates if list already has it
              if (prev.some((v) => v._id === created._id)) return prev;
              return [...prev, created];
            });
            localStorage.setItem("quickcourt_last_vid", created._id);
            navigate("/owner/courts");
          }
        }
      } else {
        toast.error(data.message || "Failed to save venue.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected network error occurred.");
    } finally {
      setIsLoading(false);
    }
  };

  const onDelete = async () => {
    if (
      !selectedVid ||
      !window.confirm("Are you sure you want to soft delete this venue?")
    )
      return;
    setIsDeleting(true);
    try {
      const res = await fetch(`${API}/owner/vid/deleteVenue`, {
        method: "POST",
        headers: authHeader(),
        body: JSON.stringify({ vid: selectedVid }),
      });
      const data = await res.json();
      if (data.success) {
        toast.success("Venue has been soft deleted.");
        setVenues(venues.filter((v) => v._id !== selectedVid)); // Remove from dropdown
        resetForm();
      } else {
        toast.error(data.message || "Failed to delete venue.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected network error occurred.");
    } finally {
      setIsDeleting(false);
    }
  };

  // --- Render Method ---
  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-5xl">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-white">
            Facility Management
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Create a new facility or edit an existing one.
          </p>
        </header>

        {/* --- Venue Selection Card --- */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <label
                htmlFor="venue-select"
                className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
              >
                Select a Venue to Edit
              </label>
              <select
                id="venue-select"
                className="w-full sm:w-80 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-3"
                value={selectedVid}
                onChange={(e) => onSelectVenue(e.target.value)}
              >
                <option value="">-- Create a New Venue --</option>
                {venues.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
            {selectedVid && (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline font-semibold"
                >
                  <FiPlus /> Create New
                </button>
                <button
                  type="button"
                  onClick={onDelete}
                  disabled={isDeleting}
                  className="flex items-center gap-2 justify-center px-4 py-2 text-sm font-medium text-red-600 bg-red-100 dark:bg-red-900/50 dark:text-red-400 border border-red-200 dark:border-red-800 rounded-lg hover:bg-red-200 dark:hover:bg-red-900 disabled:opacity-50 disabled:cursor-wait"
                >
                  {isDeleting ? (
                    <FiLoader className="animate-spin" />
                  ) : (
                    <FiTrash2 />
                  )}
                  Soft Delete
                </button>
              </div>
            )}
          </div>
        </div>

        {/* --- Main Form --- */}
        <form onSubmit={onSubmit} className="space-y-8">
          {/* Section: Basic Information */}
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-6">
              Basic Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Input Fields with Icons */}
              <div className="relative">
                <FiTag className="absolute top-3.5 left-3 text-gray-400" />
                <input
                  className="pl-10 p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Venue Name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div className="relative">
                <FiMapPin className="absolute top-3.5 left-3 text-gray-400" />
                <input
                  className="pl-10 p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="City"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                />
              </div>
              <div className="relative md:col-span-2">
                <FiMapPin className="absolute top-3.5 left-3 text-gray-400" />
                <input
                  className="pl-10 p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Full Address"
                  value={form.address}
                  onChange={(e) =>
                    setForm({ ...form, address: e.target.value })
                  }
                />
              </div>
              <div className="relative">
                <FiClock className="absolute top-3.5 left-3 text-gray-400" />
                <input
                  className="pl-10 p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Operating Hours (e.g. 06:00-22:00)"
                  value={form.operatingHours}
                  onChange={(e) =>
                    setForm({ ...form, operatingHours: e.target.value })
                  }
                />
              </div>
              <div className="relative">
                <FiHeart className="absolute top-3.5 left-3 text-gray-400" />
                <input
                  className="pl-10 p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Amenities (comma separated)"
                  value={form.amenities}
                  onChange={(e) =>
                    setForm({ ...form, amenities: e.target.value })
                  }
                />
              </div>
              <div className="relative">
                <input
                  className="p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Latitude"
                  value={form.location[0]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      location: [e.target.value, form.location[1]],
                    })
                  }
                />
              </div>
              <div className="relative">
                <input
                  className="p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Longitude"
                  value={form.location[1]}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      location: [form.location[0], e.target.value],
                    })
                  }
                />
              </div>
            </div>
            <div className="mt-6">
              <textarea
                className="p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                placeholder="About the venue..."
                rows={4}
                value={form.about}
                onChange={(e) => setForm({ ...form, about: e.target.value })}
              />
            </div>
          </div>

          {/* Section: Sports & Media */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Sports Supported
              </h2>
              <div className="flex flex-wrap gap-3">
                {sports.map((s) => (
                  <label
                    key={s}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full border-2 cursor-pointer transition-all duration-200 ${
                      form.sports.includes(s)
                        ? "bg-blue-500 border-blue-500 text-white"
                        : "bg-transparent border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-400"
                    }`}
                  >
                    <input
                      type="checkbox"
                      className="hidden"
                      checked={form.sports.includes(s)}
                      onChange={() => handleSportToggle(s)}
                    />
                    <span>{s}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-white mb-4">
                Media
              </h2>
              {/* Custom File Uploader */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Photos (max 3)
                </label>
                <div className="mt-2 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 dark:border-gray-600 border-dashed rounded-md">
                  <div className="space-y-1 text-center">
                    <FiUploadCloud className="mx-auto h-12 w-12 text-gray-400" />
                    <div className="flex text-sm text-gray-600 dark:text-gray-400">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer bg-white dark:bg-gray-800 rounded-md font-medium text-blue-600 dark:text-blue-400 hover:text-blue-500 focus-within:outline-none"
                      >
                        <span>Upload files</span>
                        <input
                          id="file-upload"
                          name="file-upload"
                          type="file"
                          className="sr-only"
                          multiple
                          accept="image/*"
                          onChange={(e) => handleFileInput(e.target.files)}
                          disabled={form.picture.length >= 3}
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </div>
                </div>
              </div>
              {/* Image Previews */}
              {form.picture.length > 0 && (
                <div className="mt-4 grid grid-cols-3 gap-4">
                  {form.picture.map((pic, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={pic}
                        alt={`Preview ${index + 1}`}
                        className="h-24 w-full object-cover rounded-md"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 flex items-center justify-center transition-opacity">
                        <button
                          onClick={() => removeImage(index)}
                          className="p-2 bg-white/70 rounded-full text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <FiX />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Intro Video (URL)
                </label>
                <input
                  className="p-3 w-full border border-gray-300 rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white focus:ring-2 focus:ring-blue-500"
                  placeholder="Optional video URL (e.g., YouTube)"
                  value={form.video}
                  onChange={(e) => setForm({ ...form, video: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* --- Submit Button --- */}
          <div className="flex justify-end pt-4">
            <button
              type="submit"
              disabled={isLoading}
              className="flex items-center justify-center gap-2 w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg shadow-md transition-transform transform hover:scale-105 disabled:opacity-50 disabled:cursor-wait"
            >
              {isLoading ? (
                <>
                  <FiLoader className="animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <>
                  <FiSave />
                  <span>
                    {selectedVid ? "Update Facility" : "Save New Facility"}
                  </span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default FacilityManagementPage;
