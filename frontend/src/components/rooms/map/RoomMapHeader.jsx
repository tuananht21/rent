const RoomMapHeader = ({ total = 0 }) => {
  return (
    <div className="pointer-events-none absolute left-3 right-3 top-3 z-[400] flex items-center justify-between gap-2">
      <div className="pointer-events-auto inline-flex items-center gap-2 rounded-md border border-rent-border bg-rent-surface/95 px-3 py-1.5 text-xs font-medium text-rent-text shadow-sm backdrop-blur-xs">
        <span className="size-2 rounded-full bg-rent-primary" />
        <span>Liên Chiểu (Bách Khoa - Sư Phạm)</span>
      </div>

      <div className="pointer-events-auto rounded-md border border-rent-border bg-rent-surface/95 px-2.5 py-1.5 text-[11px] font-medium text-rent-text-secondary shadow-sm backdrop-blur-xs">
        {total} vị trí phòng
      </div>
    </div>
  );
};

export default RoomMapHeader;