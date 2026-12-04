import mongoose from "mongoose";

const messageMigration = {
  chatId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "chats",
    required: [true, "Chat is required"],
  },

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "users",
    required: [true, "User is required"],
  },

  content: {
    type: String,
    default: "",
    max: [2000, "Message cannot exceed 2000 characters"],
  },

  images: {
    type: [String],
    default: [],
  },

  isRead: {
    type: Boolean,
    default: false,
  },
};

export default messageMigration;