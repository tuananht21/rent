import mongoose from "mongoose";

const bookingMigration = {
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "rooms",
    required: [true, "Room is required"],
  }, // Phòng được đặt lịch xem

  renterId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "Renter is required"],
  },

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "Owner is required"],
  },

  bookingDate: {
    type: Date,
    required: [true, "Booking date is required"],
  },

  bookingTime: {
    type: String,
    required: [true, "Booking time is required"],
  },

  status: {
    type: String,
    enum: ["pending", "confirmed", "cancelled", "completed", "rejected"],
    default: "pending",
  },

  note: {
    type: String,
    trim: true,
    default: "",
    max: [500, "Note cannot exceed 500 characters"],
  },
};

export default bookingMigration;
