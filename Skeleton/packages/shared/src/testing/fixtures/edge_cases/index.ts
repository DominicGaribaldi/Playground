import { type Asset, type Cart, type Creator, type Tag } from "../../contracts/schemas";

const creator: Creator = {
  id: "creator-edge",
  name: "Edge Lab",
  bio: "Testing edge cases",
};

const tags: Tag[] = [{ id: "tag-zero", name: "Zero" }];

export const assets: Asset[] = [
  {
    id: "asset-zero-price",
    title: "Freebie Texture Pack",
    description: "A set of free textures.",
    price: 0,
    currency: "USD",
    mediaType: "image",
    previewUrl: "https://example.com/previews/freebie.png",
    creator,
    tags,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const cart: Cart = {
  id: "cart-edge",
  userId: "user-edge",
  currency: "USD",
  items: [],
  subtotal: 0,
};
