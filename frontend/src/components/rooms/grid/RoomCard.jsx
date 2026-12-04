import { formatRoomPrice, getWardLabel } from "../../../utils/roomFormat";

const RoomCard = ({ room, index, total, isSelected, onSelect }) => {
  const thumbnail = room.images?.[0];
  const isLeftColumn = index % 2 === 0;
  const isTopRow = index < 2 && total > 2;
  const isLast = index === total - 1;

  return (
    <article
      onClick={() => onSelect?.(room._id)}
      className={[
        "group flex cursor-pointer flex-col gap-3 border-rent-border p-4 transition-colors sm:p-6",
        isTopRow ? "border-b" : "border-b md:border-b-0",
        isLeftColumn ? "md:border-r" : "",
        isLast ? "border-b-0" : "",
        isSelected ? "bg-rent-secondary/60" : "hover:bg-rent-background/60",
      ].filter(Boolean).join(" ")}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm border border-rent-border bg-rent-background">
        {thumbnail ? (
          <img
            src={thumbnail}
            alt={room.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 text-rent-muted">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="size-8 text-slate-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
              <circle cx="9" cy="9" r="2" />
              <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
            </svg>
            <span className="text-xs">Chưa có ảnh</span>
          </div>
        )}

        <span className="absolute left-2.5 top-2.5 rounded bg-rent-surface/95 px-2 py-0.5 text-[11px] font-semibold text-rent-primary shadow-xs">
          {getWardLabel(room.district)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex items-center justify-between gap-2">
          <span className="text-base font-bold text-rent-accent">
            {formatRoomPrice(room.price)}
          </span>

          <span className="rounded bg-rent-background px-2 py-0.5 text-xs font-medium text-rent-text-secondary">
            {room.area} m²
          </span>
        </div>

        <h3 className="line-clamp-2 text-sm font-semibold leading-snug text-rent-text transition-colors group-hover:text-rent-primary">
          {room.title}
        </h3>

        <div className="flex items-center gap-1.5 text-xs text-rent-text-secondary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="size-3.5 shrink-0 text-rent-muted"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10Z" />
            <circle cx="12" cy="11" r="2.2" />
          </svg>

          <span className="line-clamp-1">{room.address}</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-1.5">
          <div className="flex flex-wrap gap-1.5">
            {(room.utilities || []).slice(0, 2).map((utility) => (
              <span
                key={utility}
                className="rounded bg-rent-background px-2 py-0.5 text-[11px] font-medium text-rent-text-secondary"
              >
                {utility}
              </span>
            ))}
          </div>

          <span className="shrink-0 text-xs font-semibold text-rent-primary">
            Xem vị trí &rarr;
          </span>
        </div>
      </div>
    </article>
  );
};

export default RoomCard;
