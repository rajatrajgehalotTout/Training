import { useParams } from "react-router-dom";
import axiosInstance from "../axios.js";
import { useEffect, useState } from "react";
import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import customIcon from "../leafletfix.js";
import Map from "../components/Map.jsx";
export default function Details() {
  const { slug } = useParams();
  const [hotelData, setHotelData] = useState(null);
  const [longitude, latitude] =
    hotelData?.location.coordinates.coordinates || [];
  const position = [latitude, longitude];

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
        <div className="flex w-10/12 bg-white mx-auto p-5 rounded-lg flex-col gap-y-4">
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
          <div className="rounded-lg border p-2 flex justify-between items-center text-xl font-medium text-[rgb(46,79,33)]">
            <p>One of most loved homes on HotelBook</p>
            <div className="flex flex-col justify-center items-center">
              <p>{hotelData.ratings.average.toFixed(2)}</p>
              <p>{renderStars(hotelData.ratings.average)}</p>
            </div>
            <div className="flex flex-col">
              <p>Reviews</p>
              <p>{hotelData.ratings.totalReviews}</p>
            </div>
          </div>
          <hr className="my-4" />
          <div>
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
          </div>
          <div>
            <h3 className="text-[rgb(46,79,33)] font-bold text-2xl my-3">
              OverAll Rating
            </h3>
            <ul className="flex justify-evenly items-center">
              <li className="flex-1 text-center border-r ">
                <p>Cleanliness</p>
                <p>{hotelData.ratings.cleanliness.toFixed(2)}</p>
              </li>
              <li className="flex-1 text-center border-r ">
                <p>Comfort</p>
                <p>{hotelData.ratings.comfort.toFixed(2)}</p>
              </li>
              <li className="flex-1 text-center border-r ">
                <p>Loation</p>
                <p>{hotelData.ratings.location.toFixed(2)}</p>
              </li>
              <li className="flex-1 text-center">
                <p>service</p>
                <p>{hotelData.ratings.service.toFixed(2)}</p>
              </li>
            </ul>
          </div>
          {/*  map */}
          {/* <div className="w-full h-[400px] rounded-xl overflow-hidden shadow-lg border border-gray-200">
            <MapContainer
              center={position}
              zoom={13}
              scrollWheelZoom={true}
              className="h-full w-full z-0"
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              <Marker position={position} icon={customIcon}>
                <Popup>Delhi, India 🇮🇳</Popup>
              </Marker>
            </MapContainer>
          </div> */}
          <Map coordinates={position} />
        </div>
      </div>
    );
  }
}
