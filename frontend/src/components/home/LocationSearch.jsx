import React, { useState, useEffect } from "react";
import { MapPin } from "lucide-react";

const LocationSearch = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("https://ipapi.co/json/")
      .then((res) => res.json())
      .then((data) => {
        if (data.city && data.country_name === "India") {
          setQuery(data.city);
        } else {
          setQuery("Gandhinagar");
        }
      })
      .catch(() => {
        setQuery("Gandhinagar");
      });
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (value.length <= 2) setSuggestions([]);
  };

  // Debounced fetch for suggestions using Open-Meteo (India only)
  useEffect(() => {
    if (query.length <= 2) return;
    const t = setTimeout(async () => {
      try {
        const url = new URL("https://geocoding-api.open-meteo.com/v1/search");
        url.searchParams.set("name", query);
        url.searchParams.set("count", "10");
        url.searchParams.set("language", "en");
        url.searchParams.set("format", "json");
        url.searchParams.set("country_code", "in");

        const response = await fetch(url.toString());
        const data = await response.json();
        const unique = new Map();
        (data.results || []).forEach((r) => {
          const city = r.name;
          const state = r.admin1 || r.admin2 || r.admin3 || "";
          const label = state ? `${city}, ${state}` : city;
          if (city && !unique.has(label.toLowerCase())) {
            unique.set(label.toLowerCase(), label);
          }
        });
        setSuggestions(Array.from(unique.values()).slice(0, 6));
      } catch (error) {
        console.error("Error fetching city suggestions:", error);
      }
    }, 300);
    return () => clearTimeout(t);
  }, [query]);

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    setSuggestions([]);
  };

  return (
    <div className="relative">
      <div className="flex items-center bg-white rounded-lg px-4 py-3 shadow-sm transition-all duration-200">
        <MapPin className="w-5 h-5 text-black mr-3 flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={handleInputChange}
          placeholder="Search for a city..."
          className="w-full text-gray-700 placeholder-gray-400 text-sm font-medium"
        />
      </div>
      {suggestions.length > 0 && (
        <ul className="absolute z-10 w-full bg-white border border-gray-200 rounded-lg mt-2 shadow-lg max-h-48 overflow-y-auto">
          {suggestions.map((suggestion, index) => (
            <li
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
              className="flex items-center px-4 py-3 hover:bg-blue-50 cursor-pointer transition-colors duration-150 border-b border-gray-100 last:border-b-0 text-sm"
            >
              <MapPin className="w-4 h-4 text-gray-400 mr-3 flex-shrink-0" />
              <span className="text-gray-700 font-medium">{suggestion}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LocationSearch;
