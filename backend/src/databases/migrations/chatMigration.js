import mongoose from "mongoose";

const chatMigration = {
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "rooms",
    default: null,
  },

  members: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
  ],

  lastMessage: {
    type: String,
    default: "",
  },

  lastMessageAt: {
    type: Date,
    default: null,
  },
};

export default chatMigration;