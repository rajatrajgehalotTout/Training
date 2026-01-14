import { data, useParams } from "react-router-dom";
import axiosInstance from "../axios.js";
import { useEffect, useState } from "react";
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import customIcon from "../leafletfix.js";
import Map from "../components/Map.jsx";
import { useNavigate } from "react-router-dom";
export default function Details() {
  const { slug } = useParams();
  const [hotelData, setHotelData] = useState(null);
  const [longitude, latitude] =
    hotelData?.location.coordinates.coordinates || [];
  const position = [latitude, longitude];
  const navigate = useNavigate();

  const renderStars = (rating) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            className={
              i < Math.floor(rating) ? "text-yellow-500" : "text-gray-300"
            }
          >
            ★
          </span>
        ))}
      </div>
    );
  };
  async function fetchHotelDetails() {
    try {
      const { data } = await axiosInstance.get(`/hotels/details/${slug}`);
      console.log(data);
      setHotelData(data);
    } catch (err) {
      console.error("Failed to fetch hotel details", err);
    }
  }
  useEffect(() => {
    fetchHotelDetails();
  }, [slug]);

  if (hotelData === null) {
    return <div>Loading...</div>;
  } else {
    return (
      <div className="w-full bg-[rgb(160,241,189)] py-10 ">
        <div className="flex w-10/12 bg-[rgb(160,241,189)] mx-auto p-5 rounded-lg flex-col gap-y-4">
          <h2 className="font-bold text-2xl text-[rgb(46,79,33)]">
            {hotelData.name}
          </h2>
          <img
            src={hotelData.images[0].url}
            className="display-block w-full h-96 object-cover rounded-lg "
          ></img>
          <div className="text-xl font-semibold text-[rgb(46,79,33)]">
            {hotelData.description}
          </div>
          {/*  small card */}
          <div className="relative overflow-hidden rounded-2xl bg-white p-6 mb-6 shadow-xl border border-[rgb(210,248,220)]">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-[rgb(210,248,220)] to-transparent rounded-full -translate-x-12 -translate-y-12"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-tl from-[rgb(160,241,189)] to-transparent rounded-full translate-x-16 translate-y-16"></div>

            <div className="relative flex items-center justify-between">
              {/* Left Section */}
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-[rgb(46,79,33)] to-[rgb(160,241,189)] rounded-xl">
                  <span className="text-white text-2xl">❤️</span>
                </div>
                <div>
                  <div className="text-[rgb(46,79,33)] font-bold text-2xl mb-1">
                    Guest Favorite
                  </div>
                  <p className="text-gray-600">
                    One of most loved homes on HotelBook
                  </p>
                </div>
              </div>

              {/* Right Section - Combined Rating & Reviews */}
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-[rgb(46,79,33)] mb-1">
                    {hotelData.ratings.average.toFixed(1)}
                  </div>
                  <div className="flex items-center justify-center gap-1 mb-1">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className={`text-sm ${
                          i < Math.floor(hotelData.ratings.average)
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }`}
                      >
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-gray-500">Excellent</div>
                </div>

                <div className="h-12 w-px bg-[rgb(210,248,220)]"></div>

                <div className="text-center">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <span className="text-[rgb(46,79,33)] text-lg">📖</span>
                    <div className="text-3xl font-bold text-[rgb(46,79,33)]">
                      {hotelData.ratings.totalReviews}
                    </div>
                  </div>
                  <div className="text-xs text-gray-500">Verified Reviews</div>
                </div>
              </div>
            </div>
          </div>

          {/*  what this place offer */}
          {/* <div>
            <p className="text-[rgb(46,79,33)] font-bold text-2xl mb-2">
              What this place offers
            </p>
            <ul>
              {[
                [...hotelData.amenities.accessibility],
                [...hotelData.amenities.room],
                [...hotelData.amenities.general],
              ]
                .flat()
                .map((el) => {
                  switch (el) {
                    case "WiFi":
                      return <li className="text-xl font-semibold">📶 WiFi</li>;
                    case "AC":
                      return <li className="text-xl font-semibold">🍵 AC</li>;
                    case "TV":
                      return <li className="text-xl font-semibold">📺 TV</li>;
                    case "Parking":
                      return (
                        <li className="text-xl font-semibold">🚗 Parking</li>
                      );
                    case "Pool":
                      return <li className="text-xl font-semibold">🏊 Pool</li>;
                    case "Gym":
                      return <li className="text-xl font-semibold">🏋️ Gym</li>;
                    case "Spa":
                      return <li className="text-xl font-semibold">💆 Spa</li>;
                    case "Restaurant":
                      return (
                        <li className="text-xl font-semibold">🍽️ Restaurant</li>
                      );
                    case "Elevator":
                      return (
                        <li className="text-xl font-semibold">🚗 Elevator</li>
                      );
                  }
                })}
            </ul>
          </div> */}
          {/* overAll Ratings */}
          {/* <div className="bg-white rounded-2xl shadow-lg p-6 mb-6 border border-[rgb(210,248,220)]">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-br from-[rgb(160,241,189)] to-[rgb(46,79,33)] rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">⭐</span>
              </div>
              <h3 className="text-[rgb(46,79,33)] font-bold text-2xl">
                Detailed Ratings
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  label: "Cleanliness",
                  value: hotelData.ratings.cleanliness,
                  emoji: "✨",
                },
                {
                  label: "Comfort",
                  value: hotelData.ratings.comfort,
                  emoji: "🛋️",
                },
                {
                  label: "Location",
                  value: hotelData.ratings.location,
                  emoji: "📍",
                },
                {
                  label: "Service",
                  value: hotelData.ratings.service,
                  emoji: "🤝",
                },
              ].map((item, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{item.emoji}</span>
                      <span className="font-medium text-gray-800">
                        {item.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-[rgb(46,79,33)] font-bold text-lg">
                        {item.value.toFixed(1)}
                      </span>
                      <span className="text-gray-400 text-sm">/5</span>
                    </div>
                  </div>
                  <div className="h-2 bg-[rgb(210,248,220)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[rgb(160,241,189)] to-[rgb(46,79,33)] rounded-full"
                      style={{ width: `${(item.value / 5) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div> */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Takes 2/3 width */}
            <div className="lg:col-span-2 space-y-8">
              {/* What this place offers - Improved */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-[rgb(210,248,220)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-[rgb(160,241,189)] to-[rgb(46,79,33)] rounded-lg flex items-center justify-center">
                    <span className="text-white text-xl">✅</span>
                  </div>
                  <h3 className="text-[rgb(46,79,33)] font-bold text-2xl">
                    What this place offers
                  </h3>
                </div>

                {/* Amenities Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {[
                    ...hotelData.amenities.accessibility,
                    ...hotelData.amenities.room,
                    ...hotelData.amenities.general,
                  ].map((el, index) => {
                    const amenityConfig = {
                      WiFi: { emoji: "📶", label: "WiFi" },
                      AC: { emoji: "❄️", label: "Air Conditioning" },
                      TV: { emoji: "📺", label: "TV" },
                      Parking: { emoji: "🅿️", label: "Parking" },
                      Pool: { emoji: "🏊", label: "Pool" },
                      Gym: { emoji: "💪", label: "Gym" },
                      Spa: { emoji: "💆", label: "Spa" },
                      Restaurant: { emoji: "🍽️", label: "Restaurant" },
                      Elevator: { emoji: "🛗", label: "Elevator" },
                      Breakfast: { emoji: "☕", label: "Breakfast" },
                      Kitchen: { emoji: "👨‍🍳", label: "Kitchen" },
                      Laundry: { emoji: "🧺", label: "Laundry" },
                    };

                    const config = amenityConfig[el] || {
                      emoji: "✅",
                      label: el,
                    };

                    return (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 rounded-lg border border-[rgb(210,248,220)] hover:border-[rgb(160,241,189)] hover:bg-[rgb(210,248,220)]/30 transition-all"
                      >
                        <div className="text-2xl">{config.emoji}</div>
                        <div>
                          <div className="font-semibold text-gray-800">
                            {config.label}
                          </div>
                          <div className="text-sm text-gray-500">Included</div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Amenity Categories */}
                {hotelData.amenities.accessibility.length > 0 ||
                hotelData.amenities.room.length > 0 ||
                hotelData.amenities.general.length > 0 ? (
                  <div className="mt-8 pt-6 border-t border-[rgb(210,248,220)]">
                    <h4 className="text-lg font-semibold text-[rgb(46,79,33)] mb-4">
                      Amenity Categories
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {hotelData.amenities.accessibility.length > 0 && (
                        <div className="px-3 py-1 bg-[rgb(210,248,220)] text-[rgb(46,79,33)] rounded-full text-sm font-medium">
                          ♿ Accessibility
                        </div>
                      )}
                      {hotelData.amenities.room.length > 0 && (
                        <div className="px-3 py-1 bg-[rgb(210,248,220)] text-[rgb(46,79,33)] rounded-full text-sm font-medium">
                          🛏️ Room Features
                        </div>
                      )}
                      {hotelData.amenities.general.length > 0 && (
                        <div className="px-3 py-1 bg-[rgb(210,248,220)] text-[rgb(46,79,33)] rounded-full text-sm font-medium">
                          🏨 General Facilities
                        </div>
                      )}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Overall Ratings - Your existing component */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-[rgb(210,248,220)]">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-[rgb(160,241,189)] to-[rgb(46,79,33)] rounded-lg flex items-center justify-center">
                    <span className="text-white text-xl">⭐</span>
                  </div>
                  <h3 className="text-[rgb(46,79,33)] font-bold text-2xl">
                    Detailed Ratings
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    {
                      label: "Cleanliness",
                      value: hotelData.ratings.cleanliness,
                      emoji: "✨",
                    },
                    {
                      label: "Comfort",
                      value: hotelData.ratings.comfort,
                      emoji: "🛋️",
                    },
                    {
                      label: "Location",
                      value: hotelData.ratings.location,
                      emoji: "📍",
                    },
                    {
                      label: "Service",
                      value: hotelData.ratings.service,
                      emoji: "🤝",
                    },
                  ].map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-xl">{item.emoji}</span>
                          <span className="font-medium text-gray-800">
                            {item.label}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="text-[rgb(46,79,33)] font-bold text-lg">
                            {item.value.toFixed(1)}
                          </span>
                          <span className="text-gray-400 text-sm">/5</span>
                        </div>
                      </div>
                      <div className="h-2 bg-[rgb(210,248,220)] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[rgb(160,241,189)] to-[rgb(46,79,33)] rounded-full"
                          style={{ width: `${(item.value / 5) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Average Rating Summary */}
                <div className="mt-8 pt-6 border-t border-[rgb(210,248,220)]">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-semibold text-[rgb(46,79,33)]">
                        Overall Experience
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <span
                            key={i}
                            className={`text-lg ${
                              i < Math.floor(hotelData.ratings.average)
                                ? "text-yellow-400"
                                : "text-gray-300"
                            }`}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-[rgb(46,79,33)]">
                        {hotelData.ratings.average.toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-500">out of 5</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Takes 1/3 width */}
            <div className="lg:col-span-1">
              {/* Booking Card or Additional Info can go here */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-[rgb(210,248,220)] sticky top-6">
                <h3 className="text-[rgb(46,79,33)] font-bold text-2xl mb-6">
                  📅 Book Your Stay
                </h3>

                {/* Price Display */}
                <div className="mb-6">
                  <div className="text-sm text-gray-500 mb-1">
                    Starting from
                  </div>
                  <div className="text-4xl font-bold text-[rgb(46,79,33)]">
                    ${hotelData.roomTypes[0].basePrice || "N/A"}
                    <span className="text-lg text-gray-500 font-normal">
                      {" "}
                      / night
                    </span>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="space-y-4 mb-6">
                  <div className="p-3 bg-[rgb(210,248,220)] rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <span>🛏️</span>
                      <span className="font-medium">Room Details</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      King bed • Private bath •{" "}
                      {hotelData.roomTypes[0].size.value} m²
                    </div>
                  </div>

                  <div className="p-3 bg-[rgb(210,248,220)] rounded-lg">
                    <div className="flex items-center gap-2 mb-1">
                      <span>⏰</span>
                      <span className="font-medium">Check-in/out</span>
                    </div>
                    <div className="text-sm text-gray-600">
                      3:00 PM / 11:00 AM
                    </div>
                  </div>
                </div>

                {/* Booking Button */}
                <button
                  className="w-full bg-gradient-to-r from-[rgb(46,79,33)] to-[rgb(160,241,189)] text-white font-bold py-4 rounded-xl hover:shadow-lg transition-all duration-300"
                  onClick={() => {
                    navigate(`/booking/${slug}`, { state: hotelData });
                  }}
                >
                  Reserve Now
                </button>

                {/* Guarantee */}
                <div className="mt-6 pt-6 border-t border-[rgb(210,248,220)] text-center">
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-2">
                    <span>🛡️</span>
                    <span>Best Price Guarantee</span>
                  </div>
                  <div className="text-xs text-gray-500">
                    Free cancellation • No prepayment
                  </div>
                </div>
              </div>

              {/* Contact/Support Card */}
              <div className="bg-white rounded-2xl shadow-lg p-6 border border-[rgb(210,248,220)] mt-6">
                <h4 className="text-[rgb(46,79,33)] font-bold text-xl mb-4">
                  💬 Need Help?
                </h4>
                <div className="space-y-3">
                  <button className="w-full text-left p-3 rounded-lg border border-[rgb(210,248,220)] hover:bg-[rgb(210,248,220)] transition-colors">
                    <div className="flex items-center gap-2">
                      <span>📞</span>
                      <span className="font-medium">Call Support</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      24/7 customer service
                    </div>
                  </button>
                  <button className="w-full text-left p-3 rounded-lg border border-[rgb(210,248,220)] hover:bg-[rgb(210,248,220)] transition-colors">
                    <div className="flex items-center gap-2">
                      <span>💬</span>
                      <span className="font-medium">Live Chat</span>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      Instant response
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>

          <Map coordinates={position} />

          {/*  address */}
          <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-[rgb(46,79,33)] text-white rounded-xl flex items-center justify-center text-2xl">
                📍
              </div>
              <div className="flex-1">
                <h3 className="text-[rgb(46,79,33)] font-bold text-2xl mb-4">
                  Location Details
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-white border border-[rgb(160,241,189)] rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-[rgb(46,79,33)] rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-lg mb-1">
                        Address
                      </p>
                      <p className="text-gray-700">
                        {hotelData.location.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-white border border-[rgb(160,241,189)] rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-[rgb(46,79,33)] rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-lg mb-1">
                        City
                      </p>
                      <p className="text-gray-700">{hotelData.location.city}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 bg-white border border-[rgb(160,241,189)] rounded-full flex items-center justify-center mt-0.5">
                      <div className="w-2 h-2 bg-[rgb(46,79,33)] rounded-full"></div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 text-lg mb-1">
                        Country
                      </p>
                      <p className="text-gray-700">
                        {hotelData.location.country}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
