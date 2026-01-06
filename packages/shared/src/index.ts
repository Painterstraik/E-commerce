import { z } from "zod";

export const CategorySchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  type: z.enum(["components", "cleaning"]) 
});

export const ProductSchema = z.object({
  id: z.string(),
  name: z.string(),
  slug: z.string(),
  description: z.string(),
  price: z.number(),
  image_url: z.string().url().optional().or(z.literal("")),
  category_id: z.string(),
  stock: z.number().int().nonnegative().optional().default(0),
  specs: z.record(z.string(), z.string()).optional()
});

export const OrderItemSchema = z.object({
  id: z.string().optional(),
  order_id: z.string().optional(),
  product_id: z.string(),
  name: z.string(),
  price: z.number(),
  quantity: z.number().int().positive()
});

export const OrderSchema = z.object({
  id: z.string().optional(),
  user_id: z.string(),
  status: z.enum(["created", "paid", "shipped"]),
  total: z.number(),
  items: z.array(OrderItemSchema)
});

export const PriceOfferSchema = z.object({
  id: z.string().optional(),
  product_id: z.string(),
  shop_name: z.string(),
  shop_url: z.string().url(),
  price: z.number(),
  currency: z.string().default("EUR"),
  last_checked_at: z.string().optional()
});

export type Category = z.infer<typeof CategorySchema>;
export type Product = z.infer<typeof ProductSchema>;
export type Order = z.infer<typeof OrderSchema>;
export type OrderItem = z.infer<typeof OrderItemSchema>;
export type PriceOffer = z.infer<typeof PriceOfferSchema>;

export type CartItem = {
  product: Product;
  quantity: number;
};
