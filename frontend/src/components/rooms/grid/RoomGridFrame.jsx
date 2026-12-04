import RoomGridHeader from "./RoomGridHeader";
import RoomGridContent from "./RoomGridContent";
import RoomGridSkeleton from "./RoomGridSkeleton";
import RoomGridEmpty from "./RoomGridEmpty";
import RoomGridPagination from "./RoomGridPagination";

const RoomGridFrame = ({
  rooms = [],
  pagination = { total: 0, page: 1, limit: 4, totalPages: 0 },
  isLoading = false,
  error = "",
  selectedRoomId = null,
  onSelectRoom,
  onPageChange,
  onRetry,
  onReset,
}) => {
  const hasRooms = rooms.length > 0;

  return (
    <div className="flex flex-1 flex-col bg-rent-surface">
      <RoomGridHeader total={pagination.total} isLoading={isLoading} />

      {isLoading ? (
        <RoomGridSkeleton />
      ) : error ? (
        <RoomGridEmpty error={error} onRetry={onRetry} />
      ) : hasRooms ? (
        <RoomGridContent
          rooms={rooms}
          selectedRoomId={selectedRoomId}
          onSelectRoom={onSelectRoom}
        />
      ) : (
        <RoomGridEmpty onReset={onReset} />
      )}

      {pagination.totalPages > 1 && (
        <RoomGridPagination
          pagination={pagination}
          onPageChange={onPageChange}
          isLoading={isLoading}
        />
      )}
    </div>
  );
};

export default RoomGridFrame;
