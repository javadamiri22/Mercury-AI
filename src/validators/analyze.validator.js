const { z } = require("zod");

const analyzeSchema = z.object({
  product_name: z
    .string()
    .trim()
    .min(1, "Product name is required"),

  price: z
    .number()
    .positive("Price must be greater than zero"),

  city: z
    .string()
    .trim()
    .min(1, "City is required"),
});

module.exports = {
  analyzeSchema,
};