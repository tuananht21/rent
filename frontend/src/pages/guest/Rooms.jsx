import { useState } from "react";
import RoomFilterToolbar from "../../components/rooms/filters/RoomFilterToolbar";
import RoomGridFrame from "../../components/rooms/grid/RoomGridFrame";
import RoomMapPanel from "../../components/rooms/map/RoomMapPanel";
import useRooms from "../../hooks/useRooms";

const Rooms = () => {
  const {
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
  } = useRooms();

  const [selectedRoomId, setSelectedRoomId] = useState(null);
  const [showMobileMap, setShowMobileMap] = useState(false);

  const handleFocusOnMap = (roomId) => {
    setSelectedRoomId(roomId);

    if (window.innerWidth < 1024) {
      setShowMobileMap(true);
    }
  };

  const handleChangeFilter = (key, value) => {
    handleFilterChange(key, value);
    setSelectedRoomId(null);
  };

  const handleChangePage = (nextPage) => {
    handlePageChange(nextPage);
    setSelectedRoomId(null);
  };

  const handleResetFilters = () => {
    handleReset();
    setSelectedRoomId(null);
  };

  return (
    <section className="w-full border-b border-rent-border bg-rent-surface">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.45fr)_minmax(360px,1fr)]">
        <div
          className={`flex min-w-0 flex-col border-rent-border lg:border-r ${
            showMobileMap ? "hidden lg:flex" : "flex"
          }`}
        >
          <RoomFilterToolbar
            filters={filters}
            onFilterChange={handleChangeFilter}
            onReset={handleResetFilters}
            showMobileMap={showMobileMap}
            onToggleMobileMap={() => setShowMobileMap((prev) => !prev)}
          />

          <RoomGridFrame
            rooms={rooms}
            pagination={pagination}
            isLoading={isLoading}
            error={error}
            selectedRoomId={selectedRoomId}
            onSelectRoom={handleFocusOnMap}
            onPageChange={handleChangePage}
            onRetry={handleRetry}
            onReset={handleResetFilters}
          />
        </div>

        <aside
          className={`${
            showMobileMap ? "flex flex-col" : "hidden lg:block"
          } h-[calc(100vh-57px)] lg:sticky lg:top-[57px]`}
        >
          {showMobileMap && (
            <div className="flex items-center justify-between border-b border-rent-border bg-rent-surface px-4 py-2.5 lg:hidden">
              <span className="text-sm font-semibold text-rent-text">
                Bản đồ phòng trọ
              </span>

              <button
                type="button"
                onClick={() => setShowMobileMap(false)}
                className="rounded-md border border-rent-border px-3 py-1 text-xs font-medium text-rent-text hover:border-rent-primary hover:text-rent-primary"
              >
                Quay lại danh sách
              </button>
            </div>
          )}

          <div className="h-full min-h-[420px] w-full flex-1">
            <RoomMapPanel
              pins={mapPins}
              selectedRoomId={selectedRoomId}
              onSelectPin={setSelectedRoomId}
            />
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Rooms;