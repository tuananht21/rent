import express from "express";
import {
  getRoomController,
  getRoomMapController,
  getRoomByIdController,
  createRoomController,
  updateRoomController,
  deleteRoomController,
} from "../../controllers/roomController.js";

import authMiddleware from "../../middlewares/authMiddleware.js";
import { createRoomValidation, updateRoomValidation } from "../../validations/roomValidation.js";

const roomRouter = express.Router();

roomRouter.route("/")
  .get(getRoomController)
  .post(authMiddleware, createRoomValidation, createRoomController);

roomRouter.get("/map", getRoomMapController);

roomRouter.route("/:id")
  .get(getRoomByIdController)
  .put(authMiddleware, updateRoomValidation, updateRoomController)
  .delete(authMiddleware, deleteRoomController);

export default roomRouter;