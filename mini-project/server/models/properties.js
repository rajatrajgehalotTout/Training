import mongoose from "mongoose";

const { Schema, model, Types } = mongoose;

/* ================================
   Sub Schemas
================================ */

const BedConfigSchema = new Schema(
  {
    type: { type: String, required: true },
    count: { type: Number, required: true, min: 1 },
  },
  { _id: false }
);

const RoomImageSchema = new Schema(
  {
    url: { type: String, required: true },
    caption: String,
    isMain: { type: Boolean, default: false },
  },
  { _id: false }
);

const RoomTypeSchema = new Schema(
  {
    name: { type: String, required: true },
    description: String,
    maxGuests: { type: Number, required: true },
    bedConfig: [BedConfigSchema],
    size: {
      value: Number,
      unit: { type: String, enum: ["sqm", "sqft"] },
    },
    basePrice: { type: Number, required: true },
    currency: { type: String, default: "USD" },
    roomCount: { type: Number, default: 1 },
    isAvailable: { type: Boolean, default: true },
    amenities: [String],
    images: [RoomImageSchema],
  },
  { _id: true }
);

const GalleryImageSchema = new Schema(
  {
    url: { type: String, required: true },
    caption: String,
    category: {
      type: String,
      enum: ["exterior", "lobby", "room", "amenity"],
    },
    order: Number,
  },
  { _id: false }
);

/* ================================
   Main Schema
================================ */

const PropertySchema = new Schema(
  {
    ownerId: {
      type: Types.ObjectId,
      ref: "Users",
      required: true,
      index: true,
    },

    slug: { type: String, required: true, unique: true, index: true },

    /* Basic Info */
    name: { type: String, required: true },
    description: String,
    tagline: String,
    propertyType: {
      type: String,
      enum: ["hotel", "hostel", "apartment", "villa"],
      required: true,
      index: true,
    },

    /* Location */
    location: {
      address: String,
      city: { type: String, index: true },
      state: String,
      country: { type: String, index: true },
      postalCode: String,
      coordinates: {
        type: {
          type: String,
          enum: ["Point"],
          default: "Point",
        },
        coordinates: {
          type: [Number], // [lng, lat]
          required: true,
        },
      },
      timezone: String,
    },

    /* Contact */
    contact: {
      email: String,
      phone: String,
      website: String,
    },

    /* Policies */
    policies: {
      checkIn: {
        time: String,
        minAge: Number,
      },
      checkOut: {
        time: String,
      },
      cancellation: {
        freeCancellationDays: Number,
        policyText: String,
      },
      houseRules: [String],
    },

    /* Amenities */
    amenities: {
      general: [String],
      room: [String],
      accessibility: [String],
    },

    /* Room Types */
    roomTypes: [RoomTypeSchema],

    /* Images */
    images: [GalleryImageSchema],

    /* Ratings */
    ratings: {
      average: { type: Number, default: 0, index: true },
      cleanliness: Number,
      comfort: Number,
      location: Number,
      service: Number,
      value: Number,
      totalReviews: { type: Number, default: 0 },
    },

    /* Availability Map */
    availability: {
      type: Map,
      of: new Schema(
        {
          available: Number,
          price: Number,
        },
        { _id: false }
      ),
    },

    /* Status */
    status: {
      type: String,
      enum: ["pending", "active", "suspended"],
      default: "pending",
      index: true,
    },
    isFeatured: { type: Boolean, default: false },
    isVerified: { type: Boolean, default: false },

    /* Metadata */
    viewCount: { type: Number, default: 0 },
    bookingCount: { type: Number, default: 0 },

    publishedAt: Date,
  },
  {
    timestamps: true, // creates createdAt & updatedAt
  }
);

/* ================================
   Indexes
================================ */

PropertySchema.index({ "location.coordinates": "2dsphere" });
PropertySchema.index({ ownerId: 1 });
PropertySchema.index({ status: 1 });
PropertySchema.index({ "ratings.average": -1 });
PropertySchema.index({ propertyType: 1 });
PropertySchema.index({ "location.city": 1, "location.country": 1 });

/* ================================
   Export
================================ */

export default model("Property", PropertySchema);

//const PROPERTY_TYPES = ["hotel", "hostel", "apartment", "villa"];
