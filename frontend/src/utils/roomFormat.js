const WARD_LABELS = {
  "hoa-khanh-bac": "P. Hòa Khánh Bắc",
  "hoa-khanh-nam": "P. Hòa Khánh Nam",
  "hoa-minh": "P. Hòa Minh",
};

const formatMillions = (numeric) => {
  const millions = numeric / 1000000;
  return Number.isInteger(millions)
    ? millions.toString()
    : millions.toFixed(1).replace(/\.0$/, "");
};

const formatRoomPrice = (price) => {
  const numeric = Number(price);
  if (!Number.isFinite(numeric) || numeric <= 0) return "Thỏa thuận";
  if (numeric >= 1000000) {
    return `${formatMillions(numeric)} triệu/tháng`;
  }
  return `${numeric.toLocaleString("vi-VN")} đ/tháng`;
};

const formatShortPrice = (price) => {
  const numeric = Number(price);
  if (!Number.isFinite(numeric) || numeric <= 0) return "Liên hệ";
  if (numeric >= 1000000) {
    return `${formatMillions(numeric)}tr`;
  }
  return `${Math.round(numeric / 1000)}k`;
};

const getWardLabel = (ward) => WARD_LABELS[ward] || "Q. Liên Chiểu";

export {
  WARD_LABELS,
  formatRoomPrice,
  formatShortPrice,
  getWardLabel,
};