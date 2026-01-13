import mongoose from "mongoose";

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    email: { type: String, unique: true, required: true },
    passwordHash: String,
    firstName: String,
    lastName: String,
    phone: String,
    avatarUrl: String,

    role: {
      type: String,
      enum: ["user", "hotel_owner", "admin"],
      default: "user",
    },

    businessInfo: {
      businessName: String,
      businessPhone: String,
      businessAddress: String,
      taxNumber: String,
      isVerified: { type: Boolean, default: false },
    },

    isActive: { type: Boolean, default: true },
    isEmailVerified: { type: Boolean, default: false },
    verificationToken: String,

    preferences: {
      language: { type: String, default: "en" },
      currency: { type: String, default: "USD" },
      notifications: {
        email: { type: Boolean, default: true },
        sms: { type: Boolean, default: false },
        push: { type: Boolean, default: true },
      },
    },

    stats: {
      totalBookings: { type: Number, default: 0 },
      totalSpent: { type: Number, default: 0 },
      memberSince: { type: Date, default: Date.now },
    },

    wishlist: [{ type: Schema.Types.ObjectId, ref: "Property" }],
  },
  {
    timestamps: true, // ✅ Automatically adds createdAt & updatedAt
  }
);

const Users = mongoose.model("User", userSchema);
export default Users;
