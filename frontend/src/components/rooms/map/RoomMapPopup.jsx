import {
  formatRoomPrice,
  getWardLabel,
} from "../../../utils/roomFormat";

const RoomMapPopup = ({ pin }) => {
  return (
    <div className="w-52 space-y-1.5">
      {pin.images?.[0] && (
        <img
          src={pin.images[0]}
          alt={pin.title}
          className="h-24 w-full rounded object-cover"
        />
      )}
      <div className="flex items-center justify-between text-xs">
        <span className="font-bold text-[#ff5722]">
          {formatRoomPrice(pin.price)}
        </span>

        <span className="text-slate-500">{pin.area} m²</span>
      </div>

      <p className="line-clamp-2 text-xs font-semibold text-slate-800">
        {pin.title}
      </p>

      <p className="text-[11px] text-slate-500">
        {getWardLabel(pin.district)} · {pin.address}
      </p>
    </div>
  );
};

export default RoomMapPopup;