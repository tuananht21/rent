const RoomGridHeader = ({ total = 0, isLoading = false }) => {
  return (
    <div className="flex items-center justify-between border-b border-rent-border px-4 py-2.5 text-xs text-rent-text-secondary sm:px-6">
      <span>
        Danh sách{" "}
        <strong className="font-semibold text-rent-text">
          Phòng trọ Liên Chiểu
        </strong>
      </span>

      <span className="rounded bg-rent-secondary px-2 py-0.5 font-medium text-rent-primary">
        {isLoading ? "Đang tải..." : `${total} phòng phù hợp`}
      </span>
    </div>
  );
};

export default RoomGridHeader;