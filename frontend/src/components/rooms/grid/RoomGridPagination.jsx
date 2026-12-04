const RoomGridPagination = ({
  pagination,
  onPageChange,
  isLoading = false,
}) => {
  const { page = 1, totalPages = 0 } = pagination;
  const pageNumbers = Array.from({ length: totalPages },(_, index) => index + 1);

  return (
    <div className="flex items-center justify-between border-t border-rent-border px-4 py-3 sm:px-6">
      <span className="text-xs text-rent-text-secondary">
        Trang <strong className="text-rent-text">{page}</strong> / {totalPages}
      </span>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          disabled={page <= 1 || isLoading}
          onClick={() => onPageChange?.(page - 1)}
          className="rounded-md border border-rent-border px-2.5 py-1 text-xs font-medium text-rent-text transition hover:border-rent-primary hover:text-rent-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          Trước
        </button>

        {pageNumbers.map((num) => (
          <button
            key={num}
            type="button"
            disabled={isLoading}
            onClick={() => onPageChange?.(num)}
            className={`min-w-[28px] rounded-md border px-2 py-1 text-xs font-semibold transition ${
              num === page
                ? "border-rent-primary bg-rent-primary text-white"
                : "border-rent-border text-rent-text hover:border-rent-primary hover:text-rent-primary"
            }`}
          >
            {num}
          </button>
        ))}

        <button
          type="button"
          disabled={page >= totalPages || isLoading}
          onClick={() => onPageChange?.(page + 1)}
          className="rounded-md border border-rent-border px-2.5 py-1 text-xs font-medium text-rent-text transition hover:border-rent-primary hover:text-rent-primary disabled:cursor-not-allowed disabled:opacity-40"
        >
          Sau
        </button>
      </div>
    </div>
  );
};

export default RoomGridPagination;