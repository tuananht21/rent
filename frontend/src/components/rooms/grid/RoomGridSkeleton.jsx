const skeletonSlots = [1, 2, 3, 4];

const RoomGridSkeleton = () => {
  return (
    <div className="grid flex-1 grid-cols-1 md:grid-cols-2">
      {skeletonSlots.map((slot, index) => {
        const isLeftColumn = index % 2 === 0;
        const isTopRow = index < 2;

        return (
          <div
            key={slot}
            className={[
              "flex animate-pulse flex-col gap-3 border-rent-border p-4 sm:p-6",
              isTopRow ? "border-b" : "border-b md:border-b-0",
              isLeftColumn ? "md:border-r" : "",
              index === skeletonSlots.length - 1 ? "border-b-0" : "",
            ].filter(Boolean).join(" ")}
          >
            <div className="aspect-[16/10] w-full rounded-sm bg-slate-200/70" />

            <div className="flex items-center justify-between gap-2">
              <div className="h-4 w-28 rounded bg-slate-200/80" />
              <div className="h-4 w-14 rounded bg-slate-100" />
            </div>

            <div className="space-y-1.5">
              <div className="h-4 w-11/12 rounded bg-slate-200/90" />
              <div className="h-4 w-2/3 rounded bg-slate-200/70" />
            </div>

            <div className="h-3.5 w-3/4 rounded bg-slate-100" />
          </div>
        );
      })}
    </div>
  );
};

export default RoomGridSkeleton;