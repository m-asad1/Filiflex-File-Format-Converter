import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { 
      type: String, 
      required: true 
    },

    email: { 
      type: String, 
      required: true, 
      unique: true 
    },

    password: { 
      type: String, 
      required: true 
    },

    // optional: for email verification
    isVerified: { 
      type: Boolean, 
      default: false 
    },

    // store profile image if you want
    avatar: { 
      type: String, 
      default: null 
    },

    // ⭐ main addition — Track conversions
    conversionHistory: [
      {
        originalName: String,
        outputFormat: String,
        fileSize: Number,
        downloadUrl: String, 
        createdAt: { type: Date, default: Date.now }
      }
    ],

    // optional — if you add daily limits
    conversionsToday: {
      type: Number,
      default: 0
    },
    lastConversionDate: {
      type: Date,
      default: null
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    }
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model("User", userSchema);
