const RoomGridEmpty = ({ error, onRetry, onReset }) => {
  if (error) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
        <p className="text-sm font-medium text-rent-error">{error}</p>

        <button
          type="button"
          onClick={onRetry}
          className="rounded-md bg-rent-primary px-4 py-2 text-xs font-semibold text-white transition hover:bg-rent-primary-hover"
        >
          Thử lại
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <p className="text-sm font-medium text-rent-text">
        Không tìm thấy phòng trọ phù hợp tại 3 phường Liên Chiểu.
      </p>

      <p className="text-xs text-rent-text-secondary">
        Hãy thử thay đổi phường, khoảng giá hoặc từ khóa tìm kiếm khác.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="rounded-md border border-rent-border px-4 py-2 text-xs font-semibold text-rent-text transition hover:border-rent-primary hover:text-rent-primary"
      >
        Đặt lại bộ lọc
      </button>
    </div>
  );
};

export default RoomGridEmpty;