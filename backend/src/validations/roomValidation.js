import Joi from "joi";
import ApiError from "../utils/ApiError.js";
import slugify from "../utils/slugify.js";
import { LIEN_CHIEU_WARDS } from "../seed/data/roomSeed.js";

const validateWard = (value, helpers) => {
  const normalized = slugify(value);
  if (!LIEN_CHIEU_WARDS.includes(normalized)) {
    return helpers.error("any.only");
  }
  return normalized;
};

const locationSchema = Joi.object({
  type: Joi.string().valid("Point").default("Point").messages({
    "any.only": "location.type phải là 'Point'.",
  }),
  coordinates: Joi.array()
    .ordered(
      Joi.number().min(-180).max(180).required().strict().messages({
        "number.base": "Kinh độ (longitude) phải là một số.",
        "number.min": "Kinh độ phải từ -180 trở lên.",
        "number.max": "Kinh độ không được vượt quá 180.",
        "any.required": "Thiếu kinh độ (longitude).",
      }),
      Joi.number().min(-90).max(90).required().strict().messages({
        "number.base": "Vĩ độ (latitude) phải là một số.",
        "number.min": "Vĩ độ phải từ -90 trở lên.",
        "number.max": "Vĩ độ không được vượt quá 90.",
        "any.required": "Thiếu vĩ độ (latitude).",
      }),
    )
    .length(2)
    .required()
    .messages({
      "array.base":
        "location.coordinates phải là một mảng [longitude, latitude].",
      "array.length":
        "location.coordinates phải gồm đúng 2 phần tử [longitude, latitude].",
      "any.required": "location.coordinates là trường bắt buộc.",
    }),
});

const createRoomValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      title: Joi.string().min(5).max(150).required().trim().strict().messages({
        "string.base": "title phải là một chuỗi văn bản.",
        "string.empty": "title không được để trống.",
        "any.required": "title là trường bắt buộc.",
        "string.min": "title phải có ít nhất {#limit} ký tự.",
        "string.max": "title không được quá {#limit} ký tự.",
      }),
      description: Joi.string().max(2000).required().trim().strict().messages({
        "string.base": "description phải là một chuỗi văn bản.",
        "string.empty": "description không được để trống.",
        "any.required": "description là trường bắt buộc.",
        "string.max": "description không được quá {#limit} ký tự.",
      }),
      categoryId: Joi.string()
        .pattern(/^[0-9a-fA-F]{24}$/)
        .required()
        .messages({
          "string.base": "categoryId phải là một chuỗi.",
          "string.empty": "categoryId không được để trống.",
          "any.required": "categoryId là trường bắt buộc.",
          "string.pattern.base": "categoryId không hợp lệ.",
        }),
      price: Joi.number().min(0).required().strict().messages({
        "number.base": "price phải là một số.",
        "any.required": "price là trường bắt buộc.",
        "number.min": "price không được nhỏ hơn {#limit}.",
      }),
      area: Joi.number().min(1).required().strict().messages({
        "number.base": "area phải là một số.",
        "any.required": "area là trường bắt buộc.",
        "number.min": "area phải lớn hơn 0.",
      }),
      address: Joi.string().required().trim().strict().messages({
        "string.base": "address phải là một chuỗi văn bản.",
        "string.empty": "address không được để trống.",
        "any.required": "address là trường bắt buộc.",
      }),
      district: Joi.string()
        .min(2)
        .max(100)
        .required()
        .trim()
        .strict()
        .custom(validateWard)
        .messages({
          "string.base": "district phải là một chuỗi văn bản.",
          "string.empty": "district không được để trống.",
          "any.required": "district là trường bắt buộc.",
          "string.min": "district phải có ít nhất {#limit} ký tự.",
          "string.max": "district không được quá {#limit} ký tự.",
          "any.only":
            "Khu vực chỉ hỗ trợ 3 phường: Hòa Khánh Bắc, Hòa Khánh Nam, Hòa Minh.",
        }),
      location: locationSchema.required().messages({
        "any.required": "location là trường bắt buộc.",
      }),
      images: Joi.array().items(Joi.string().uri().trim()).messages({
        "array.base": "images phải là một mảng đường dẫn ảnh.",
      }),
      utilities: Joi.array().items(Joi.string().trim()).messages({
        "array.base": "utilities phải là một mảng tiện ích.",
      }),
    });
    req.body = await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details
      ? error.details.map((detail) => detail.message).join(", ")
      : error.message;
    next(new ApiError(400, errorMessage));
  }
};

const updateRoomValidation = async (req, res, next) => {
  try {
    const schema = Joi.object({
      title: Joi.string().min(5).max(150).trim().strict().messages({
        "string.base": "title phải là một chuỗi văn bản.",
        "string.empty": "title không được để trống.",
        "string.min": "title phải có ít nhất {#limit} ký tự.",
        "string.max": "title không được quá {#limit} ký tự.",
      }),
      description: Joi.string().max(2000).trim().strict().messages({
        "string.base": "description phải là một chuỗi văn bản.",
        "string.empty": "description không được để trống.",
        "string.max": "description không được quá {#limit} ký tự.",
      }),
      categoryId: Joi.string()
        .pattern(/^[0-9a-fA-F]{24}$/)
        .messages({
          "string.base": "categoryId phải là một chuỗi.",
          "string.pattern.base": "categoryId không hợp lệ.",
        }),
      price: Joi.number().min(0).strict().messages({
        "number.base": "price phải là một số.",
        "number.min": "price không được nhỏ hơn {#limit}.",
      }),
      area: Joi.number().min(1).strict().messages({
        "number.base": "area phải là một số.",
        "number.min": "area phải lớn hơn 0.",
      }),
      address: Joi.string().trim().strict().messages({
        "string.base": "address phải là một chuỗi văn bản.",
        "string.empty": "address không được để trống.",
      }),
      district: Joi.string()
        .min(2)
        .max(100)
        .trim()
        .strict()
        .custom(validateWard)
        .messages({
          "string.base": "district phải là một chuỗi văn bản.",
          "string.empty": "district không được để trống.",
          "string.min": "district phải có ít nhất {#limit} ký tự.",
          "string.max": "district không được quá {#limit} ký tự.",
          "any.only":
            "Khu vực chỉ hỗ trợ 3 phường: Hòa Khánh Bắc, Hòa Khánh Nam, Hòa Minh.",
        }),
      location: locationSchema,
      images: Joi.array().items(Joi.string().uri().trim()).messages({
        "array.base": "images phải là một mảng đường dẫn ảnh.",
      }),
      utilities: Joi.array().items(Joi.string().trim()).messages({
        "array.base": "utilities phải là một mảng tiện ích.",
      }),
      status: Joi.string()
        .valid("available", "reserved", "rented", "hidden")
        .messages({
          "any.only": "status không hợp lệ.",
        }),
    })
      .min(1)
      .messages({
        "object.min": "Vui lòng cung cấp ít nhất một trường cần cập nhật.",
      });
    req.body = await schema.validateAsync(req.body, { abortEarly: false });
    next();
  } catch (error) {
    const errorMessage = error.details
      ? error.details.map((detail) => detail.message).join(", ")
      : error.message;
    next(new ApiError(400, errorMessage));
  }
};

export { createRoomValidation, updateRoomValidation };
