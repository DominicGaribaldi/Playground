import { z } from "zod";

export const currencySchema = z.enum(["USD", "EUR", "GBP"]);
export const mediaTypeSchema = z.enum(["image", "audio", "video", "3d", "other"]);

export const creatorSchema = z.object({
  id: z.string(),
  name: z.string(),
  bio: z.string().optional(),
  avatarUrl: z.string().url().optional(),
  links: z.array(z.string().url()).optional(),
});

export const tagSchema = z.object({
  id: z.string(),
  name: z.string(),
});

export const assetSummarySchema = z.object({
  id: z.string(),
  title: z.string(),
  price: z.number().nonnegative(),
  currency: currencySchema,
  mediaType: mediaTypeSchema,
  previewUrl: z.string().url(),
});

export const assetSchema = assetSummarySchema.extend({
  description: z.string().optional(),
  creator: creatorSchema,
  tags: z.array(tagSchema).default([]),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export const paginationSchema = z.object({
  page: z.number().int().nonnegative(),
  perPage: z.number().int().positive(),
  total: z.number().int().nonnegative(),
});

export const assetListResponseSchema = z.object({
  data: z.array(assetSchema),
  pagination: paginationSchema,
});

export const creatorWithAssetsSchema = creatorSchema.extend({
  assets: z.array(assetSchema),
});

export const cartItemSchema = z.object({
  id: z.string(),
  asset: assetSummarySchema,
  quantity: z.number().int().positive(),
});

export const cartSchema = z.object({
  id: z.string(),
  userId: z.string(),
  items: z.array(cartItemSchema),
  currency: currencySchema,
  subtotal: z.number().nonnegative(),
});

export const orderSchema = z.object({
  id: z.string(),
  userId: z.string(),
  items: z.array(cartItemSchema),
  currency: currencySchema,
  total: z.number().nonnegative(),
  createdAt: z.string(),
});

export const addCartItemRequestSchema = z.object({
  assetId: z.string(),
  quantity: z.number().int().positive().default(1),
});

export const searchAssetsRequestSchema = z.object({
  query: z.string().optional(),
  tag: z.string().optional(),
  mediaType: mediaTypeSchema.optional(),
  page: z.number().int().optional(),
  perPage: z.number().int().optional(),
});

export type Currency = z.infer<typeof currencySchema>;
export type MediaType = z.infer<typeof mediaTypeSchema>;
export type Creator = z.infer<typeof creatorSchema>;
export type Tag = z.infer<typeof tagSchema>;
export type AssetSummary = z.infer<typeof assetSummarySchema>;
export type Asset = z.infer<typeof assetSchema>;
export type Pagination = z.infer<typeof paginationSchema>;
export type AssetListResponse = z.infer<typeof assetListResponseSchema>;
export type CreatorWithAssets = z.infer<typeof creatorWithAssetsSchema>;
export type CartItem = z.infer<typeof cartItemSchema>;
export type Cart = z.infer<typeof cartSchema>;
export type Order = z.infer<typeof orderSchema>;
export type AddCartItemRequest = z.infer<typeof addCartItemRequestSchema>;
export type SearchAssetsRequest = z.infer<typeof searchAssetsRequestSchema>;
