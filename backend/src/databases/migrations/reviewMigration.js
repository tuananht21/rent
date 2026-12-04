import mongoose from "mongoose";

const reviewMigration = {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "User is required"],
  },

  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "rooms",
    required: [true, "Room is required"],
  },

  rating: {
    type: Number,
    required: [true, "Rating is required"],
    min: [1, "Rating must be at least 1"],
    max: [5, "Rating cannot exceed 5"],
  },

  comment: {
    type: String,
    trim: true,
    default: "",
    max: [1000, "Comment cannot exceed 1000 characters"],
  },
};

export default reviewMigration;
