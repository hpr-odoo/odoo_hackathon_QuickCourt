import { Link } from "react-router-dom";
import LocationSearch from "../components/home/LocationSearch";
import VenuesSection from "../components/home/VenuesSection";
import PopularSports from "../components/home/PopularSports";

const PublicHomePage = () => {
  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="lg:pr-8">
            <LocationSearch />
            <div className="mt-6">
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                FIND PLAYERS & VENUES NEARBY
              </h1>
              <p className="text-gray-600 text-base md:text-lg">
                Seamlessly explore sports venues and play with sports
                enthusiasts just like you!
              </p>
            </div>
          </div>
          <div className="hidden lg:block lg:border-l lg:pl-8">
            <img
              src="/assets/placeholder.png"
              alt="Sports Community"
              className="w-full h-auto rounded-lg shadow-lg"
            />
          </div>
        </div>

        {/* Venues Section */}
        <div className="mt-12">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-900">Book Venues</h2>
            <Link
              to="/venues"
              className="text-gray-900 hover:underline font-medium"
            >
              {"See all venues >"}
            </Link>
          </div>
          <VenuesSection limited={false} />
        </div>

        {/* Popular Sports Section */}
        <PopularSports />
      </div>
    </div>
  );
};

export default PublicHomePage;
