import { useEffect, useState } from "react";
import { getRoomMapPinsApi, getRoomsApi } from "../apis/clients/roomApi";

const initialFilters = {
  district: "",
  priceRange: "",
  areaRange: "",
  sort: "newest",
  search: "",
};

const initialPagination = {
  total: 0,
  page: 1,
  limit: 4,
  totalPages: 0,
};

const useRooms = () => {
  const [filters, setFilters] = useState(initialFilters);
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reloadKey, setReloadKey] = useState(0);

  const [rooms, setRooms] = useState([]);
  const [pagination, setPagination] = useState(initialPagination);
  const [mapPins, setMapPins] = useState([]);

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Debounce tìm kiếm
  useEffect(() => {
    const nextSearch = filters.search.trim();

    if (nextSearch === debouncedSearch) return;

    const timer = setTimeout(() => {
      setDebouncedSearch(nextSearch);
      setPage(1);
      setIsLoading(true);
    }, 350);

    return () => clearTimeout(timer);
  }, [filters.search, debouncedSearch]);

  // Lấy danh sách phòng trọ
  useEffect(() => {
    let isCancelled = false;

    const loadRooms = async () => {
      try {
        const res = await getRoomsApi({
          district: filters.district,
          priceRange: filters.priceRange,
          areaRange: filters.areaRange,
          sort: filters.sort,
          search: debouncedSearch,
          page,
          limit: initialPagination.limit,
        });

        if (isCancelled) return;

        if (res?.success) {
          setRooms(
            Array.isArray(res.data?.rooms) ? res.data.rooms : []
          );

          setPagination(
            res.data?.pagination || initialPagination
          );

          setError("");
        } else {
          setError(res?.message || "Không thể tải danh sách phòng trọ.");
        }
      } catch (err) {
        if (!isCancelled) {
          setError(err?.message || "Không thể tải danh sách phòng trọ.");
        }
      } finally {
        if (!isCancelled) {
          setIsLoading(false);
        }
      }
    };

    loadRooms();

    return () => {
      isCancelled = true;
    };
  }, [
    filters.district,
    filters.priceRange,
    filters.areaRange,
    filters.sort,
    debouncedSearch,
    page,
    reloadKey,
  ]);

  // Lấy vị trí phòng trọ trên bản đồ
  useEffect(() => {
    let isCancelled = false;

    const loadMapPins = async () => {
      try {
        const res = await getRoomMapPinsApi({
          district: filters.district,
          priceRange: filters.priceRange,
          areaRange: filters.areaRange,
          sort: filters.sort,
          search: debouncedSearch,
        });

        if (!isCancelled) {
          setMapPins(
            res?.success && Array.isArray(res.data) ? res.data : []
          );
        }
      } catch {
        if (!isCancelled) {
          setMapPins([]);
        }
      }
    };

    loadMapPins();

    return () => {
      isCancelled = true;
    };
  }, [
    filters.district,
    filters.priceRange,
    filters.areaRange,
    filters.sort,
    debouncedSearch,
    reloadKey,
  ]);

  // Thay đổi bộ lọc
  const handleFilterChange = (key, value) => {
    if (filters[key] === value) return;

    setFilters((prev) => ({...prev,[key]: value,}));

    if (key !== "search") {
      setIsLoading(true);
      setPage(1);
    }
  };

  // Chuyển trang
  const handlePageChange = (nextPage) => {
    if (
      nextPage < 1 ||
      nextPage > pagination.totalPages ||
      nextPage === page
    ) {
      return;
    }

    setIsLoading(true);
    setPage(nextPage);
  };

  // Tải lại dữ liệu
  const handleRetry = () => {
    setIsLoading(true);
    setError("");
    setReloadKey((prev) => prev + 1);
  };

  // Đặt lại bộ lọc
  const handleReset = () => {
    setIsLoading(true);
    setFilters({ ...initialFilters });
    setDebouncedSearch("");
    setPage(1);
    setError("");
    setReloadKey((prev) => prev + 1);
  };

  return {
    filters,
    rooms,
    pagination,
    mapPins,
    isLoading,
    error,
    handleFilterChange,
    handlePageChange,
    handleRetry,
    handleReset,
  };
};

export default useRooms;