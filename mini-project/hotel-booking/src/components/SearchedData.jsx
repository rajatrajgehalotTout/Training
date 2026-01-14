import { useEffect } from "react";
import { useInputData } from "../hooks/inputDataHook.js";
import { useState } from "react";
import axiosInstance from "../axios.js";
import { useNavigate } from "react-router-dom";

export default function SearchedData() {
  const { inputData } = useInputData();
  const [hotels, setHotels] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchHotels() {
      const response = await axiosInstance.get(
        `/hotels/search?destination=${inputData.destination}`
      );
      setHotels(response.data);
      console.log("=============");
      console.log(response.data[0]._id);
      console.log(response.data[0].name);
      console.log(response.data[0].ratings.average.toFixed(2));
      console.log("=============");
    }
    fetchHotels();
  }, [inputData]);

  if (hotels.length === 0) {
    return (
      <div className="min-h-screen bg-[rgb(210,248,220)] p-8">
        <h2 className="text-2xl font-bold text-[rgb(46,79,33)] mb-6">
          No Hotels Available
        </h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[rgb(210,248,220)] p-8">
      <h2 className="text-2xl font-bold text-[rgb(46,79,33)] mb-6">
        Available Hotels
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {hotels.map((hotel) => (
          <div
            key={hotel._id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition"
          >
            {/* Image */}
            <img
              src={hotel.images[0].url}
              alt={hotel.title}
              className="h-48 w-full object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-semibold text-[rgb(46,79,33)]">
                  {hotel.name}
                </h3>

                <span className="bg-[rgb(160,241,189)] text-[rgb(46,79,33)] text-sm font-semibold px-2 py-1 rounded-md">
                  ⭐ {hotel.ratings.average.toFixed(2)}
                </span>
              </div>

              <button
                className="mt-3 w-full bg-[rgb(46,79,33)] text-white py-2 rounded-lg hover:bg-[rgb(36,63,26)] transition"
                onClick={() => navigate(`/hotels/details/${hotel.slug}`)}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
