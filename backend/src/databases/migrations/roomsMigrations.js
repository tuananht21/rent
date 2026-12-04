import mongoose from "mongoose";
import { LIEN_CHIEU_WARDS } from "../../seed/data/roomSeed.js";

const roomsMigration = {
  title: {
    type: String,
    required: [true, "Room title is required"],
    min: [5, "Title must be at least 5 characters"],
    max: [150, "Title cannot exceed 150 characters"],
  },

  description: {
    type: String,
    required: [true, "Room description is required"],
    max: [2000, "Description cannot exceed 2000 characters"],
  },

  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "categories",
    required: [true, "Category is required"],
  },

  ownerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "Room owner is required"],
  },

  price: {
    type: Number,
    required: [true, "Room price is required"],
    min: [0, "Price cannot be negative"],
  },

  area: {
    type: Number,
    required: [true, "Room area is required"],
    min: [1, "Area must be greater than 0"],
  },

  address: {
    type: String,
    required: [true, "Room address is required"],
  },

  district: {
    type: String,
    enum: {
      values: LIEN_CHIEU_WARDS,
      message:
        "Khu vực chỉ hỗ trợ 3 phường: Hòa Khánh Bắc, Hòa Khánh Nam, Hòa Minh",
    },
    required: [true, "Room district is required"],
    trim: true,
    index: true,
  },

  location: {
    type: {
      type: String,
      enum: ["Point"],
    },
    coordinates: {
      type: [Number], // [kinh độ, vĩ độ]
    },
  },

  images: {
    type: [String],
    default: [],
  },

  utilities: {
    type: [String],
    default: [],
  },

  status: {
    type: String,
    enum: ["available", "reserved", "rented", "hidden"],
    default: "available",
  },
};

export default roomsMigration;
