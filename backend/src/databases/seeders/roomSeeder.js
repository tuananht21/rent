import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import connect from "../../configs/mongodb.js";
import redis from "../../configs/redis.js";
import categoryModel from "../../models/categoryModel.js";
import roomModel from "../../models/roomModel.js";
import userModel from "../../models/userModel.js";
import { clearRoomCache } from "../../utils/roomQuery.js";

const SAMPLE_CATEGORIES = [
  { name: "Phòng trọ sinh viên", slug: "phong-tro-sinh-vien", description: "Phòng trọ giá hợp lý gần khu vực đại học" },
  { name: "Chung cư mini", slug: "chung-cu-mini", description: "Phòng khép kín đầy đủ nội thất" },
  { name: "Ở ghép / Ký túc xá tư", slug: "o-ghep-ktx-tu", description: "Phòng rộng tiết kiệm chi phí cho sinh viên" },
];

const SAMPLE_ROOMS = [
  // Hòa Khánh Bắc (khu vực ĐH Bách Khoa)
  {
    title: "Phòng trọ gác lửng sát cổng chính ĐH Bách Khoa",
    description: "Phòng sạch sẽ, có gác lửng rộng, giờ giấc tự do, cách cổng ĐH Bách Khoa Đà Nẵng chỉ 3 phút đi bộ.",
    categorySlug: "phong-tro-sinh-vien",
    price: 1800000,
    area: 18,
    address: "K54/12 Nguyễn Lương Bằng, P. Hòa Khánh Bắc, Q. Liên Chiểu",
    district: "hoa-khanh-bac",
    location: { type: "Point", coordinates: [108.1496, 16.0748] },
    images: ["https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Wifi", "Gác lửng", "Giờ tự do"],
  },
  {
    title: "Phòng trọ khép kín đường Ngô Sĩ Liên có điều hòa",
    description: "Khu dân cư an ninh, camera 24/7, nhà xe rộng rãi, đi bộ ra chợ Hòa Khánh và ĐH Bách Khoa rất gần.",
    categorySlug: "phong-tro-sinh-vien",
    price: 2500000,
    area: 24,
    address: "48 Ngô Sĩ Liên, P. Hòa Khánh Bắc, Q. Liên Chiểu",
    district: "hoa-khanh-bac",
    location: { type: "Point", coordinates: [108.1469, 16.0719] },
    images: ["https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Điều hòa", "Wifi", "Để xe miễn phí"],
  },
  {
    title: "Studio full nội thất Phạm Như Xương gần Bách Khoa",
    description: "Trang bị sẵn giường nệm, tủ lạnh, máy giặt chung, ban công thoáng mát, phù hợp sinh viên năm cuối hoặc đi làm.",
    categorySlug: "chung-cu-mini",
    price: 4200000,
    area: 34,
    address: "112 Phạm Như Xương, P. Hòa Khánh Bắc, Q. Liên Chiểu",
    district: "hoa-khanh-bac",
    location: { type: "Point", coordinates: [108.1525, 16.0698] },
    images: ["https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Full nội thất", "Điều hòa", "Máy giặt"],
  },
  {
    title: "Căn hộ 2 phòng ngủ Lạc Long Quân gần biển Nguyễn Tất Thành",
    description: "Không gian rộng rãi cho nhóm 3-4 sinh viên ĐH Bách Khoa, có bếp riêng, ban công hướng biển thoáng gió.",
    categorySlug: "chung-cu-mini",
    price: 6500000,
    area: 54,
    address: "205 Lạc Long Quân, P. Hòa Khánh Bắc, Q. Liên Chiểu",
    district: "hoa-khanh-bac",
    location: { type: "Point", coordinates: [108.1445, 16.0772] },
    images: ["https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80"],
    utilities: ["2 phòng ngủ", "Bếp riêng", "Ban công"],
  },

  // Hòa Khánh Nam (giữa ĐH Bách Khoa & ĐH Sư Phạm)
  {
    title: "Phòng trọ sinh viên giá rẻ đường Mẹ Suốt",
    description: "Phòng gọn gàng, lát gạch men sạch sẽ, có kệ bếp nấu ăn, gần khu ăn uống sinh viên Mẹ Suốt.",
    categorySlug: "phong-tro-sinh-vien",
    price: 1650000,
    area: 17,
    address: "79 Mẹ Suốt, P. Hòa Khánh Nam, Q. Liên Chiểu",
    district: "hoa-khanh-nam",
    location: { type: "Point", coordinates: [108.1538, 16.0631] },
    images: ["https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Wifi", "Kệ bếp", "Giá sinh viên"],
  },
  {
    title: "Phòng trọ mới xây đường Đồng Kè thuận tiện đi Sư Phạm",
    description: "Khu trọ yên tĩnh, sạch đẹp, khóa vân tay an toàn, di chuyển sang ĐH Sư Phạm và ĐH Bách Khoa chỉ 5 phút.",
    categorySlug: "phong-tro-sinh-vien",
    price: 2900000,
    area: 26,
    address: "35 Đồng Kè, P. Hòa Khánh Nam, Q. Liên Chiểu",
    district: "hoa-khanh-nam",
    location: { type: "Point", coordinates: [108.1566, 16.0672] },
    images: ["https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Khóa vân tay", "Điều hòa", "Nóng lạnh"],
  },
  {
    title: "Phòng rộng ban công Hoàng Văn Thái phù hợp ở nhóm",
    description: "Phòng thoáng có cửa sổ lớn, vệ sinh khép kín, chỗ phơi đồ riêng và bãi giữ xe có bảo vệ.",
    categorySlug: "o-ghep-ktx-tu",
    price: 3800000,
    area: 32,
    address: "164 Hoàng Văn Thái, P. Hòa Khánh Nam, Q. Liên Chiểu",
    district: "hoa-khanh-nam",
    location: { type: "Point", coordinates: [108.1512, 16.0588] },
    images: ["https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Ban công", "Wifi", "Bảo vệ 24/7"],
  },
  {
    title: "Chung cư mini Chơn Tâm 2 đầy đủ tiện nghi cao cấp",
    description: "Có thang máy, máy giặt sấy, nội thất gỗ hiện đại, nằm giữa trục đường nối Bách Khoa và Sư Phạm.",
    categorySlug: "chung-cu-mini",
    price: 4900000,
    area: 38,
    address: "22 Chơn Tâm 2, P. Hòa Khánh Nam, Q. Liên Chiểu",
    district: "hoa-khanh-nam",
    location: { type: "Point", coordinates: [108.1583, 16.0649] },
    images: ["https://images.unsplash.com/photo-1536376072261-38c75010e6c9?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Thang máy", "Full nội thất", "Máy giặt"],
  },

  // Hòa Minh (khu vực ĐH Sư Phạm)
  {
    title: "Phòng trọ tiết kiệm Tôn Đức Thắng ngay gần ĐH Sư Phạm",
    description: "Nằm trong kiệt rộng ô tô tránh, yên tĩnh học bài, cách cổng ĐH Sư Phạm Đà Nẵng khoảng 300m.",
    categorySlug: "phong-tro-sinh-vien",
    price: 1900000,
    area: 19,
    address: "K459/18 Tôn Đức Thắng, P. Hòa Minh, Q. Liên Chiểu",
    district: "hoa-minh",
    location: { type: "Point", coordinates: [108.1608, 16.0616] },
    images: ["https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Gần ĐH Sư Phạm", "Wifi", "Không chung chủ"],
  },
  {
    title: "Phòng trọ khép kín đường Kinh Dương Vương gần biển",
    description: "Không gian mát mẻ quanh năm, gần tuyến xe buýt và công viên biển Nguyễn Tất Thành, tiện lợi sinh hoạt.",
    categorySlug: "phong-tro-sinh-vien",
    price: 3300000,
    area: 28,
    address: "88 Kinh Dương Vương, P. Hòa Minh, Q. Liên Chiểu",
    district: "hoa-minh",
    location: { type: "Point", coordinates: [108.1649, 16.0691] },
    images: ["https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Điều hòa", "Nóng lạnh", "Gần biển"],
  },
  {
    title: "Căn hộ mini đường Yên Thế đầy đủ nội thất sát Sư Phạm",
    description: "Thiết kế hiện đại, bếp riêng hút mùi, ban công phơi đồ thoáng, thích hợp 2 người ở lâu dài.",
    categorySlug: "chung-cu-mini",
    price: 4600000,
    area: 36,
    address: "120 Yên Thế, P. Hòa Minh, Q. Liên Chiểu",
    district: "hoa-minh",
    location: { type: "Point", coordinates: [108.1675, 16.0579] },
    images: ["https://images.unsplash.com/photo-1501183638710-841dd1904471?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Full nội thất", "Bếp riêng", "Khóa vân tay"],
  },
  {
    title: "Phòng rộng lớn đường Bắc Sơn gần bến xe & ĐH Sư Phạm",
    description: "Diện tích lớn 52m2 chia 2 khu tách biệt, có sân để xe rộng và camera an ninh toàn khu.",
    categorySlug: "o-ghep-ktx-tu",
    price: 6200000,
    area: 52,
    address: "95 Bắc Sơn, P. Hòa Minh, Q. Liên Chiểu",
    district: "hoa-minh",
    location: { type: "Point", coordinates: [108.1636, 16.0545] },
    images: ["https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=800&q=80"],
    utilities: ["Diện tích lớn", "Ở nhóm", "An ninh"],
  },
];

const seedRooms = async () => {
  await connect();

  try {
    let landlord = await userModel.findOne({ email: "chutro.lienchieu@rent.local" });
    if (!landlord) {
      const hashedPassword = await bcrypt.hash("Rent123456@", 10);
      landlord = await userModel.create({
        userName: "Chủ trọ Liên Chiểu",
        email: "chutro.lienchieu@rent.local",
        phone: "0905123456",
        password: hashedPassword,
        role: "landlord",
      });
    }

    const categoryMap = new Map();
    for (const cat of SAMPLE_CATEGORIES) {
      const doc = await categoryModel.findOneAndUpdate(
        { slug: cat.slug },
        { $setOnInsert: cat },
        { upsert: true, new: true }
      );
      categoryMap.set(cat.slug, doc._id);
    }

    const sampleTitles = SAMPLE_ROOMS.map((r) => r.title);
    await roomModel.deleteMany({
      ownerId: landlord._id,
      title: { $in: sampleTitles },
    });

    const docsToInsert = SAMPLE_ROOMS.map(({ categorySlug, ...room }) => ({
      ...room,
      categoryId: categoryMap.get(categorySlug),
      ownerId: landlord._id,
      status: "available",
    }));

    const inserted = await roomModel.insertMany(docsToInsert);
    await clearRoomCache();

    console.log(`✅ Đã seed thành công ${inserted.length} phòng trọ mẫu tại 3 phường Liên Chiểu!`);
  } finally {
    await mongoose.disconnect();
    redis.disconnect();
  }
};

seedRooms().catch((error) => {
  console.error("❌ Lỗi seed dữ liệu phòng trọ:", error);
  process.exit(1);
});
