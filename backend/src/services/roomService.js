import mongoose from "mongoose";
import categoryModel from "../models/categoryModel.js";
import roomModel from "../models/roomModel.js";
import "../models/userModel.js";
import ApiError from "../utils/ApiError.js";
import slugify from "../utils/slugify.js";
import {
  buildRoomQuery,
  getRoomCache,
  setRoomCache,
  clearRoomCache,
} from "../seed/data/roomSeed.js";

const getRoomService = async (query = {}) => {
  try {
    const { filter, sortOption, page, limit, skip, cacheParams } =
      buildRoomQuery(query);
    const cacheKey = `rooms:list:${JSON.stringify(cacheParams)}`;

    const cachedRooms = await getRoomCache(cacheKey);
    if (cachedRooms) {
      return cachedRooms;
    }

    const [rooms, total] = await Promise.all([
      roomModel
        .find(filter)
        .populate("categoryId", "name")
        .populate("ownerId", "userName")
        .sort(sortOption)
        .skip(skip)
        .limit(limit)
        .lean(),
      roomModel.countDocuments(filter),
    ]);

    const result = {
      rooms,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };

    await setRoomCache(cacheKey, result);

    return result;
  } catch (error) {
    throw new ApiError(
      500,
      error.message || "Không thể lấy danh sách phòng trọ",
    );
  }
};

const getRoomMapService = async (query = {}) => {
  try {
    const { filter, sortOption, cacheParams } = buildRoomQuery(query);
    const mapFilter = {
      ...filter,
      "location.coordinates.1": { $exists: true },
    };
    const cacheKey = `rooms:map:${JSON.stringify({ ...cacheParams, page: undefined, limit: undefined })}`;

    const cachedPins = await getRoomCache(cacheKey);
    if (cachedPins) {
      return cachedPins;
    }

    const pins = await roomModel
      .find(mapFilter)
      .select("_id title price area address district location images")
      .sort(sortOption)
      .lean();

    await setRoomCache(cacheKey, pins);

    return pins;
  } catch (error) {
    throw new ApiError(
      500,
      error.message || "Không thể lấy dữ liệu bản đồ phòng trọ",
    );
  }
};

const getRoomByIdService = async (id) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new ApiError(400, "ID phòng trọ không hợp lệ");
    }

    const room = await roomModel
      .findOne({ _id: id, status: { $ne: "hidden" } })
      .populate("categoryId", "name")
      .populate("ownerId", "userName phone avatar")
      .lean();

    if (!room) {
      throw new ApiError(404, "Phòng trọ không tồn tại");
    }

    return room;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(
      500,
      error.message || "Không thể lấy thông tin phòng trọ",
    );
  }
};

const createRoomService = async (data, ownerId) => {
  try {
    const category = await categoryModel.findById(data.categoryId);

    if (!category) {
      throw new ApiError(404, "Danh mục không tồn tại");
    }

    const room = await roomModel.create({
      ...data,
      district: slugify(data.district),
      ownerId,
    });

    await clearRoomCache();

    return room;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error.message || "Không thể tạo phòng trọ");
  }
};

const updateRoomService = async (id, data, ownerId) => {
  try {
    const room = await roomModel.findOne({
      _id: id,
      ownerId,
    });

    if (!room) {
      throw new ApiError(
        404,
        "Phòng trọ không tồn tại hoặc bạn không có quyền cập nhật",
      );
    }

    if (data.categoryId) {
      const category = await categoryModel.findById(data.categoryId);

      if (!category) {
        throw new ApiError(404, "Danh mục không tồn tại");
      }
    }

    const updateData = { ...data };
    delete updateData.ownerId;
    if (updateData.district) {
      updateData.district = slugify(updateData.district);
    }

    const updatedRoom = await roomModel
      .findByIdAndUpdate(id, updateData, {
        new: true,
        runValidators: true,
      })
      .populate("categoryId", "name")
      .populate("ownerId", "userName");

    await clearRoomCache();

    return updatedRoom;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error.message || "Không thể cập nhật phòng trọ");
  }
};

const deleteRoomService = async (id, ownerId) => {
  try {
    const room = await roomModel.findOne({
      _id: id,
      ownerId,
    });

    if (!room) {
      throw new ApiError(
        404,
        "Phòng trọ không tồn tại hoặc bạn không có quyền xóa",
      );
    }

    await roomModel.findByIdAndDelete(id);
    await clearRoomCache();

    return room;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(500, error.message || "Không thể xóa phòng trọ");
  }
};

export {
  getRoomService,
  getRoomMapService,
  getRoomByIdService,
  createRoomService,
  updateRoomService,
  deleteRoomService,
};
