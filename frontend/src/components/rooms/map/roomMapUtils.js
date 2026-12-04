import L from "leaflet";
import { formatShortPrice } from "../../../utils/roomFormat";

export const escapeHtml = (value = "") =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");

export const createRoomCardIcon = (pin, isSelected) => {
  const priceLabel = escapeHtml(formatShortPrice(pin.price));
  const titleAttr = escapeHtml(pin.title || "Phòng trọ");
  const imageUrl = pin.images?.[0] ? escapeHtml(pin.images[0]) : "";

  const bg = isSelected ? "#0045a8" : "#ffffff";
  const textColor = isSelected ? "#ffffff" : "#0045a8";

  const shadow = isSelected
    ? "0 6px 16px rgba(0, 69, 168, 0.38)"
    : "0 3px 10px rgba(15, 23, 42, 0.22)";

  const thumbHtml = imageUrl
    ? `<img src="${imageUrl}" alt="${titleAttr}" style="width:54px;height:42px;object-fit:cover;border-radius:6px;display:block;background:#f1f5f9;" />`
    : `<div style="width:54px;height:42px;border-radius:6px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;color:#94a3b8;font-size:10px;font-weight:600;">Trọ</div>`;

  return L.divIcon({
    className: "rent-map-room-card-marker",
    html: `
      <div style="
        position:relative;
        display:inline-flex;
        flex-direction:column;
        align-items:center;
        padding:4px 4px 5px;
        border-radius:10px;
        background:${bg};
        border:2px solid #ffffff;
        box-shadow:${shadow};
        transform:${isSelected ? "scale(1.08)" : "scale(1)"};
        transition:transform 0.15s ease;
      ">
        ${thumbHtml}
        <span style="
          margin-top:3px;
          font-size:12px;
          font-weight:800;
          line-height:1.15;
          color:${textColor};
          white-space:nowrap;
        ">${priceLabel}</span>
        <span style="
          position:absolute;
          bottom:-5px;
          left:50%;
          width:9px;
          height:9px;
          background:${bg};
          transform:translateX(-50%) rotate(45deg);
          border-right:2px solid #ffffff;
          border-bottom:2px solid #ffffff;
        "></span>
      </div>
    `,
    iconSize: [66, 74],
    iconAnchor: [33, 76],
    popupAnchor: [0, -70],
  });
};