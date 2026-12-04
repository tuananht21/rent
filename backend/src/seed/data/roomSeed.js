import redis from "../../configs/redis.js";
import slugify from "../../utils/slugify.js";

const LIEN_CHIEU_WARDS = ["hoa-khanh-bac", "hoa-khanh-nam", "hoa-minh"];

const PRICE_RANGES = {
  "under-2": { $lt: 2000000 },
  "2-4": { $gte: 2000000, $lte: 4000000 },
  "4-6": { $gt: 4000000, $lte: 6000000 },
  "over-6": { $gt: 6000000 },
};

const AREA_RANGES = {
  "under-20": { $lt: 20 },
  "20-30": { $gte: 20, $lte: 30 },
  "30-50": { $gt: 30, $lte: 50 },
  "over-50": { $gt: 50 },
};

const SORT_OPTIONS = {
  newest: { createdAt: -1 },
  "price-asc": { price: 1, createdAt: -1 },
  "price-desc": { price: -1, createdAt: -1 },
  "area-desc": { area: -1, createdAt: -1 },
};

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const buildRoomQuery = (query = {}) => {
  const {
    categoryId = "",
    address = "",
    district = "",
    priceRange = "",
    areaRange = "",
    sort = "newest",
    search = "",
    page = 1,
    limit = 4,
  } = query;

  const filter = { status: "available" };

  if (categoryId && /^[0-9a-fA-F]{24}$/.test(String(categoryId).trim())) {
    filter.categoryId = String(categoryId).trim();
  }

  const trimmedAddress = String(address).trim();
  if (trimmedAddress) {
    filter.address = new RegExp(escapeRegex(trimmedAddress), "i");
  }

  const normalizedDistrict = district ? slugify(district) : "";
  if (normalizedDistrict) {
    filter.district = normalizedDistrict;
  }

  if (PRICE_RANGES[priceRange]) {
    filter.price = PRICE_RANGES[priceRange];
  }

  if (AREA_RANGES[areaRange]) {
    filter.area = AREA_RANGES[areaRange];
  }

  const trimmedSearch = String(search).trim();
  if (trimmedSearch) {
    const searchRegex = new RegExp(escapeRegex(trimmedSearch), "i");
    filter.$or = [
      { title: searchRegex },
      { address: searchRegex },
      { description: searchRegex },
    ];
  }

  const parsedPage = Math.max(1, Number.parseInt(page, 10) || 1);
  const parsedLimit = Math.min(
    50,
    Math.max(1, Number.parseInt(limit, 10) || 4),
  );
  const sortKey = SORT_OPTIONS[sort] ? sort : "newest";

  const cacheParams = {
    categoryId: filter.categoryId || "",
    address: trimmedAddress,
    district: normalizedDistrict,
    priceRange: PRICE_RANGES[priceRange] ? priceRange : "",
    areaRange: AREA_RANGES[areaRange] ? areaRange : "",
    sort: sortKey,
    search: trimmedSearch,
    page: parsedPage,
    limit: parsedLimit,
  };

  return {
    filter,
    sortOption: SORT_OPTIONS[sortKey],
    page: parsedPage,
    limit: parsedLimit,
    skip: (parsedPage - 1) * parsedLimit,
    cacheParams,
  };
};

const getRoomCache = async (key) => {
  if (redis.status !== "ready") return null;
  try {
    const cached = await redis.get(key);
    return cached ? JSON.parse(cached) : null;
  } catch {
    return null;
  }
};

const setRoomCache = async (key, data, ttlSeconds = 3600) => {
  if (redis.status !== "ready") return;
  try {
    await redis.set(key, JSON.stringify(data), "EX", ttlSeconds);
  } catch {
    // Ignore cache write failures so main DB flow continues
  }
};

const clearRoomCache = async () => {
  if (redis.status !== "ready") return;
  try {
    const keys = await redis.keys("rooms:*");
    if (keys.length > 0) await redis.del(...keys);
  } catch {
    // Ignore cache invalidation failures
  }
};

export {
  LIEN_CHIEU_WARDS,
  buildRoomQuery,
  getRoomCache,
  setRoomCache,
  clearRoomCache,
};
