import instance from "../../utils/customizeAxios";

const cleanParams = (params = {}) =>
  Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== undefined && value !== null)
  );

const getRoomsApi = (params = {}) => {
  return instance.get("rooms", { params: cleanParams(params) });
};

const getRoomMapPinsApi = (params = {}) => {
  return instance.get("rooms/map", { params: cleanParams(params) });
};

const getRoomDetailApi = (id = "") => {
  return instance.get(`rooms/${id}`);
};

const createRoomApi = (data) => {
  return instance.post("rooms", data);
};

const updateRoomApi = (id = "", data = {}) => {
  return instance.put(`rooms/${id}`, data);
};

const deleteRoomApi = (id = "") => {
  return instance.delete(`rooms/${id}`);
};

export {
  getRoomsApi,
  getRoomMapPinsApi,
  getRoomDetailApi,
  createRoomApi,
  updateRoomApi,
  deleteRoomApi,
};
