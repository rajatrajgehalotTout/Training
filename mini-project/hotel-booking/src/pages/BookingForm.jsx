import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams, useNavigate } from "react-router-dom";
import { useInputData } from "../hooks/inputDataHook.js";
import { useLocation } from "react-router-dom";

export default function BookingForm() {
  const location = useLocation();
  const { state } = location;
  console.log("this is in booking");
  console.log(state);
  const { slug } = useParams();
  const navigate = useNavigate();
  const [hotelData, setHotelData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [totalPrice, setTotalPrice] = useState(0);
  const [nights, setNights] = useState(1);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const { inputData } = useInputData();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      checkIn: `${inputData.fromDate}`,
      checkOut: `${inputData.toDate}`,
      guests: `${inputData.guests}`,
      rooms: 1,
      roomType: "",
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      specialRequests: "",
      paymentMethod: "credit_card",
      cardNumber: "",
      cardExpiry: "",
      cardCVC: "",
      agreeTerms: false,
    },
  });

  // Watch for date changes to calculate nights
  const checkIn = watch("checkIn");
  const checkOut = watch("checkOut");
  const guests = watch("guests");
  const rooms = watch("rooms");
  const roomType = watch("roomType");

  // Available room types with data
  const roomTypes = [
    {
      id: "standard",
      name: "Standard Room",
      price: 120,
      capacity: 2,
      emoji: "🛏️",
      features: ["King Bed", "City View", "Free WiFi"],
    },
    {
      id: "deluxe",
      name: "Deluxe Room",
      price: 180,
      capacity: 3,
      emoji: "🌟",
      features: ["King Bed", "Balcony", "City View", "Mini Bar"],
    },
    {
      id: "suite",
      name: "Executive Suite",
      price: 280,
      capacity: 4,
      emoji: "👑",
      features: ["Two King Beds", "Living Area", "Mountain View", "Jacuzzi"],
    },
    {
      id: "family",
      name: "Family Room",
      price: 220,
      capacity: 5,
      emoji: "👨‍👩‍👧‍👦",
      features: ["Two Queen Beds", "Extra Space", "Game Console"],
    },
  ];

  // Fetch hotel data
  useEffect(() => {
    const fetchHotel = async () => {
      try {
        // Replace with your actual API call
        const mockHotel = {
          name: "Grand Hotel & Spa",
          price: 180,
          ratings: { average: 4.5 },
          location: { city: "New York" },
        };
        setHotelData(mockHotel);
      } catch (error) {
        console.error("Error fetching hotel:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchHotel();
  }, [slug]);

  // Calculate nights and total price
  useEffect(() => {
    if (checkIn && checkOut) {
      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setNights(diffDays);
    } else {
      setNights(1);
    }
  }, [checkIn, checkOut]);

  // Update total price when room selection or nights change
  useEffect(() => {
    if (selectedRoom && nights > 0) {
      const basePrice = selectedRoom.price * nights * rooms;
      const tax = basePrice * 0.1; // 10% tax
      const serviceFee = basePrice * 0.05; // 5% service fee
      setTotalPrice(basePrice + tax + serviceFee);
    }
  }, [selectedRoom, nights, rooms]);

  // Update selected room when roomType changes
  useEffect(() => {
    const room = roomTypes.find((r) => r.id === roomType);
    setSelectedRoom(room);
  }, [roomType]);

  const onSubmit = async (data) => {
    console.log("Booking data:", data);
    console.log("Total price:", totalPrice);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Show success message and redirect
    alert(
      `Booking confirmed! Confirmation number: HB${Date.now()
        .toString()
        .slice(-6)}`
    );
    navigate("/booking-confirmation");
  };

  // Calculate tomorrow's date for minimum checkout
  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  // Calculate minimum check-in date (today)
  const getToday = () => {
    return new Date().toISOString().split("T")[0];
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[rgb(210,248,220)] to-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🏨</div>
          <div className="text-[rgb(46,79,33)] font-bold text-xl">
            Loading booking form...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[rgb(210,248,220)] to-white py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[rgb(46,79,33)] hover:text-[rgb(160,241,189)] transition-colors mb-4"
          >
            <span className="text-xl">←</span>
            <span>Back to Hotel Details</span>
          </button>

          <div className="bg-white rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-[rgb(46,79,33)] mb-2">
                  Book Your Stay
                </h1>
                <p className="text-gray-600">
                  Complete the form below to reserve your room
                </p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-[rgb(46,79,33)]">
                  ${selectedRoom?.price || hotelData?.price || 0}
                  <span className="text-lg text-gray-500"> / night</span>
                </div>
                <div className="text-sm text-gray-500">Starting price</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Booking Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Dates & Guests */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-[rgb(46,79,33)] mb-6 flex items-center gap-2">
                  <span className="text-2xl">📅</span>
                  Dates & Guests
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Check-in Date *
                    </label>
                    <input
                      type="date"
                      min={getToday()}
                      {...register("checkIn", {
                        required: "Check-in date is required",
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.checkIn ? "border-red-300" : "border-gray-300"
                      }`}
                    />
                    {errors.checkIn && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.checkIn.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Check-out Date *
                    </label>
                    <input
                      type="date"
                      min={checkIn || getTomorrow()}
                      {...register("checkOut", {
                        required: "Check-out date is required",
                        validate: (value) => {
                          if (checkIn && new Date(value) <= new Date(checkIn)) {
                            return "Check-out must be after check-in";
                          }
                          return true;
                        },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.checkOut ? "border-red-300" : "border-gray-300"
                      }`}
                    />
                    {errors.checkOut && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.checkOut.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Guests *
                    </label>
                    <select
                      {...register("guests", {
                        required: "Number of guests is required",
                        min: { value: 1, message: "Minimum 1 guest" },
                        max: { value: 10, message: "Maximum 10 guests" },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.guests ? "border-red-300" : "border-gray-300"
                      }`}
                    >
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <option key={num} value={num}>
                          {num} Guest{num !== 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                    {errors.guests && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.guests.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Rooms *
                    </label>
                    <select
                      {...register("rooms", {
                        required: "Number of rooms is required",
                        min: { value: 1, message: "Minimum 1 room" },
                        max: { value: 5, message: "Maximum 5 rooms" },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.rooms ? "border-red-300" : "border-gray-300"
                      }`}
                    >
                      {[1, 2, 3, 4, 5].map((num) => (
                        <option key={num} value={num}>
                          {num} Room{num !== 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                    {errors.rooms && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.rooms.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Room Type Selection */}
                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-4">
                    Select Room Type *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {roomTypes.map((room) => (
                      <div
                        key={room.id}
                        className={`border rounded-xl p-4 cursor-pointer transition-all ${
                          roomType === room.id
                            ? "border-[rgb(46,79,33)] bg-[rgb(210,248,220)] ring-2 ring-[rgb(160,241,189)]"
                            : "border-gray-300 hover:border-[rgb(160,241,189)]"
                        }`}
                        onClick={() => setValue("roomType", room.id)}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-3">
                            <div className="text-2xl">{room.emoji}</div>
                            <div>
                              <div className="font-bold text-gray-800">
                                {room.name}
                              </div>
                              <div className="text-sm text-gray-600">
                                Up to {room.capacity} guests
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xl font-bold text-[rgb(46,79,33)]">
                              ${room.price}
                            </div>
                            <div className="text-sm text-gray-500">
                              per night
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {room.features.map((feature, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-white text-xs rounded-full border"
                            >
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  <input
                    type="hidden"
                    {...register("roomType", {
                      required: "Please select a room type",
                    })}
                  />
                  {errors.roomType && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.roomType.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Guest Information */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-[rgb(46,79,33)] mb-6 flex items-center gap-2">
                  <span className="text-2xl">👤</span>
                  Guest Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      {...register("firstName", {
                        required: "First name is required",
                        minLength: {
                          value: 2,
                          message: "Minimum 2 characters",
                        },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.firstName ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="John"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      {...register("lastName", {
                        required: "Last name is required",
                        minLength: {
                          value: 2,
                          message: "Minimum 2 characters",
                        },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.lastName ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="Doe"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.lastName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      {...register("email", {
                        required: "Email is required",
                        pattern: {
                          value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                          message: "Invalid email address",
                        },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.email ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="john@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      {...register("phone", {
                        required: "Phone number is required",
                        pattern: {
                          value: /^[+]?[\d\s\-()]+$/,
                          message: "Invalid phone number",
                        },
                      })}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                        errors.phone ? "border-red-300" : "border-gray-300"
                      }`}
                      placeholder="+1 (555) 123-4567"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-600">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Special Requests (Optional)
                  </label>
                  <textarea
                    {...register("specialRequests")}
                    rows="3"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent"
                    placeholder="Early check-in, dietary requirements, accessibility needs, etc."
                  />
                </div>
              </div>

              {/* Payment Information */}
              <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-xl font-bold text-[rgb(46,79,33)] mb-6 flex items-center gap-2">
                  <span className="text-2xl">💳</span>
                  Payment Information
                </h2>

                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-4">
                      Payment Method *
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <label
                        className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                          watch("paymentMethod") === "credit_card"
                            ? "border-[rgb(46,79,33)] bg-[rgb(210,248,220)]"
                            : "border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          value="credit_card"
                          {...register("paymentMethod")}
                          className="text-[rgb(46,79,33)]"
                        />
                        <div className="flex items-center gap-2">
                          <span>💳</span>
                          <span>Credit Card</span>
                        </div>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                          watch("paymentMethod") === "paypal"
                            ? "border-[rgb(46,79,33)] bg-[rgb(210,248,220)]"
                            : "border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          value="paypal"
                          {...register("paymentMethod")}
                          className="text-[rgb(46,79,33)]"
                        />
                        <div className="flex items-center gap-2">
                          <span>📱</span>
                          <span>PayPal</span>
                        </div>
                      </label>

                      <label
                        className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                          watch("paymentMethod") === "cash"
                            ? "border-[rgb(46,79,33)] bg-[rgb(210,248,220)]"
                            : "border-gray-300"
                        }`}
                      >
                        <input
                          type="radio"
                          value="cash"
                          {...register("paymentMethod")}
                          className="text-[rgb(46,79,33)]"
                        />
                        <div className="flex items-center gap-2">
                          <span>💰</span>
                          <span>Pay at Hotel</span>
                        </div>
                      </label>
                    </div>
                  </div>

                  {watch("paymentMethod") === "credit_card" && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Card Number *
                        </label>
                        <input
                          type="text"
                          {...register("cardNumber", {
                            required: "Card number is required",
                            pattern: {
                              value: /^[0-9]{16}$/,
                              message: "Invalid card number (16 digits)",
                            },
                          })}
                          className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                            errors.cardNumber
                              ? "border-red-300"
                              : "border-gray-300"
                          }`}
                          placeholder="1234 5678 9012 3456"
                          maxLength="16"
                        />
                        {errors.cardNumber && (
                          <p className="mt-1 text-sm text-red-600">
                            {errors.cardNumber.message}
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            Expiry Date *
                          </label>
                          <input
                            type="text"
                            {...register("cardExpiry", {
                              required: "Expiry date is required",
                              pattern: {
                                value: /^(0[1-9]|1[0-2])\/[0-9]{2}$/,
                                message: "Invalid expiry (MM/YY)",
                              },
                            })}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                              errors.cardExpiry
                                ? "border-red-300"
                                : "border-gray-300"
                            }`}
                            placeholder="MM/YY"
                          />
                          {errors.cardExpiry && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.cardExpiry.message}
                            </p>
                          )}
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">
                            CVC *
                          </label>
                          <input
                            type="text"
                            {...register("cardCVC", {
                              required: "CVC is required",
                              pattern: {
                                value: /^[0-9]{3,4}$/,
                                message: "Invalid CVC (3-4 digits)",
                              },
                            })}
                            className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-[rgb(160,241,189)] focus:border-transparent ${
                              errors.cardCVC
                                ? "border-red-300"
                                : "border-gray-300"
                            }`}
                            placeholder="123"
                            maxLength="4"
                          />
                          {errors.cardCVC && (
                            <p className="mt-1 text-sm text-red-600">
                              {errors.cardCVC.message}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6">
                  <label className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      {...register("agreeTerms", {
                        required: "You must agree to the terms and conditions",
                      })}
                      className="mt-1 w-5 h-5 text-[rgb(46,79,33)] rounded focus:ring-[rgb(160,241,189)]"
                    />
                    <span className="text-sm text-gray-600">
                      I agree to the hotel's cancellation policy and terms &
                      conditions. I understand that I may be charged a fee for
                      late cancellation.
                    </span>
                  </label>
                  {errors.agreeTerms && (
                    <p className="mt-2 text-sm text-red-600">
                      {errors.agreeTerms.message}
                    </p>
                  )}
                </div>
              </div>
            </form>
          </div>

          {/* Right Column - Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-6">
              <h2 className="text-xl font-bold text-[rgb(46,79,33)] mb-6 flex items-center gap-2">
                <span className="text-2xl">📋</span>
                Booking Summary
              </h2>

              {/* Hotel Info */}
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[rgb(46,79,33)] to-[rgb(160,241,189)] rounded-lg flex items-center justify-center">
                    <span className="text-white text-xl">🏨</span>
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">
                      {hotelData?.name || "Grand Hotel & Spa"}
                    </div>
                    <div className="text-sm text-gray-600">
                      {hotelData?.location?.city || "New York"}
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-sm">
                  {checkIn && checkOut && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Check-in</span>
                        <span className="font-medium">
                          {new Date(checkIn).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Check-out</span>
                        <span className="font-medium">
                          {new Date(checkOut).toLocaleDateString()}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Nights</span>
                        <span className="font-medium">{nights}</span>
                      </div>
                    </>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Guests</span>
                    <span className="font-medium">
                      {guests} guest{guests !== 1 ? "s" : ""}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Rooms</span>
                    <span className="font-medium">
                      {rooms} room{rooms !== 1 ? "s" : ""}
                    </span>
                  </div>
                  {selectedRoom && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Room Type</span>
                      <span className="font-medium">{selectedRoom.name}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-bold text-gray-800 mb-4">
                  Price Breakdown
                </h3>
                <div className="space-y-2 text-sm">
                  {selectedRoom && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">
                        Room rate ({nights} night{nights !== 1 ? "s" : ""})
                      </span>
                      <span>
                        ${(selectedRoom.price * nights * rooms).toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tax (10%)</span>
                    <span>
                      $
                      {(selectedRoom
                        ? selectedRoom.price * nights * rooms * 0.1
                        : 0
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Service fee (5%)</span>
                    <span>
                      $
                      {(selectedRoom
                        ? selectedRoom.price * nights * rooms * 0.05
                        : 0
                      ).toFixed(2)}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex justify-between font-bold text-lg">
                      <span>Total</span>
                      <span className="text-[rgb(46,79,33)]">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 bg-[rgb(210,248,220)] p-4 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span>🎁</span>
                    <span className="font-medium text-[rgb(46,79,33)]">
                      Free Cancellation
                    </span>
                  </div>
                  <p className="text-xs text-gray-600">
                    Cancel up to 24 hours before check-in for a full refund.
                  </p>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                onClick={handleSubmit(onSubmit)}
                disabled={isSubmitting || !selectedRoom}
                className={`w-full mt-6 py-4 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 ${
                  isSubmitting || !selectedRoom
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-gradient-to-r from-[rgb(46,79,33)] to-[rgb(160,241,189)] text-white hover:shadow-xl hover:-translate-y-0.5"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <span className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <span>🔒</span>
                    Book Now - ${totalPrice.toFixed(2)}
                  </>
                )}
              </button>

              <div className="mt-4 text-center text-xs text-gray-500">
                <p>🔒 Your payment is secure and encrypted</p>
                <p className="mt-1">No booking fees • Best price guaranteed</p>
              </div>
            </div>

            {/* Support */}
            <div className="bg-white rounded-2xl shadow-lg p-6 mt-6">
              <h3 className="font-bold text-[rgb(46,79,33)] mb-4 flex items-center gap-2">
                <span className="text-xl">💬</span>
                Need Help?
              </h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[rgb(210,248,220)] rounded-lg flex items-center justify-center">
                    <span className="text-xl">📞</span>
                  </div>
                  <div>
                    <div className="font-medium">24/7 Support</div>
                    <div className="text-sm text-gray-600">1-800-HOTELBOOK</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[rgb(210,248,220)] rounded-lg flex items-center justify-center">
                    <span className="text-xl">💬</span>
                  </div>
                  <div>
                    <div className="font-medium">Live Chat</div>
                    <div className="text-sm text-gray-600">
                      Instant assistance
                    </div>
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
