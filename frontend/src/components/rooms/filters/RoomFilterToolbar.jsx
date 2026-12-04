import {
  districtOptions,
  priceOptions,
  areaOptions,
  sortOptions,
} from "../../../constants/roomFilter";

const filterSelects = [
  { key: "district", label: "Chọn khu vực", options: districtOptions },
  { key: "priceRange", label: "Chọn khoảng giá", options: priceOptions },
  { key: "areaRange", label: "Chọn diện tích", options: areaOptions },
  { key: "sort", label: "Sắp xếp", options: sortOptions },
];

const RoomFilterToolbar = ({
  filters,
  onFilterChange,
  onReset,
  showMobileMap,
  onToggleMobileMap,
}) => {
  const hasActiveFilter =
    Boolean(filters.district) ||
    Boolean(filters.priceRange) ||
    Boolean(filters.areaRange) ||
    Boolean(filters.search) ||
    filters.sort !== "newest";

  return (
    <div className="border-b border-rent-border bg-rent-surface px-4 py-4 sm:px-6">
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {filterSelects.map(({ key, label, options }) => (
          <div key={key} className="relative">
            <select
              aria-label={label}
              value={filters[key]}
              onChange={(e) => onFilterChange(key, e.target.value)}
              className="h-10 w-full cursor-pointer appearance-none rounded-md border border-rent-border bg-rent-surface pl-3 pr-8 text-xs font-medium text-rent-text outline-none transition hover:border-rent-primary focus:border-rent-primary focus:ring-1 focus:ring-rent-primary sm:text-sm"
            >
              {options.map((option) => (
                <option key={option.value || "default"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="pointer-events-none absolute right-2.5 top-1/2 size-4 -translate-y-1/2 text-rent-text-secondary"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="relative flex-1">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-rent-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>

          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange("search", e.target.value)}
            placeholder="Tìm kiếm phòng trọ theo tên đường, quận/huyện, từ khóa..."
            className="h-10 w-full rounded-md border border-rent-border bg-rent-background pl-9 pr-9 text-sm text-rent-text placeholder:text-rent-muted outline-none transition focus:border-rent-primary focus:bg-rent-surface focus:ring-1 focus:ring-rent-primary"
          />

          {filters.search && (
            <button
              type="button"
              onClick={() => onFilterChange("search", "")}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-rent-muted hover:text-rent-text"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="size-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>

        {hasActiveFilter && (
          <button
            type="button"
            onClick={onReset}
            className="h-10 shrink-0 rounded-md border border-rent-border px-3 text-xs font-medium text-rent-text-secondary transition hover:border-rent-primary hover:text-rent-primary sm:text-sm"
          >
            Đặt lại
          </button>
        )}

        <button
          type="button"
          onClick={onToggleMobileMap}
          className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-md bg-rent-primary px-3 text-xs font-semibold text-white transition hover:bg-rent-primary-hover lg:hidden"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 20l-5.447-2.724A1 1 0 0 1 3 16.382V5.618a1 1 0 0 1 1.447-.894L9 7m0 13 6-3m-6 3V7m6 10 5.447 2.724A1 1 0 0 0 21 18.382V7.618a1 1 0 0 0-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>

          {showMobileMap ? "Danh sách" : "Bản đồ"}
        </button>
      </div>
    </div>
  );
};

export default RoomFilterToolbar;