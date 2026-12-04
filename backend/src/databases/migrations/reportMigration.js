import mongoose from "mongoose";

const reportMigration = {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "User is required"],
  },

  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "rooms",
    default: null,
  },

  reason: {
    type: String,
    enum: ["fake", "scam", "spam", "other"],
    required: [true, "Report reason is required"],
  },

  description: {
    type: String,
    trim: true,
    default: "",
    max: [1000, "Description cannot exceed 1000 characters"],
  },

  status: {
    type: String,
    enum: ["pending", "reviewing", "resolved", "rejected"],
    default: "pending",
  },
};

export default reportMigration;
