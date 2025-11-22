import { type Asset, type Cart, type Creator, type Tag } from "../../contracts/schemas";

export const creators: Creator[] = [
  {
    id: "creator-1",
    name: "Aurora Studio",
    bio: "Ambient visuals and soundscapes",
    avatarUrl: "https://example.com/avatars/aurora.png",
    links: ["https://aurorastudio.example.com"],
  },
];

export const tags: Tag[] = [
  { id: "tag-visual", name: "Visual" },
  { id: "tag-audio", name: "Audio" },
  { id: "tag-abstract", name: "Abstract" },
];

export const assets: Asset[] = [
  {
    id: "asset-1",
    title: "Chromatic Dreams",
    description: "A pack of 10 abstract motion backgrounds.",
    price: 29,
    currency: "USD",
    mediaType: "video",
    previewUrl: "https://example.com/previews/chromatic-dreams.mp4",
    creator: creators[0],
    tags: [tags[0], tags[2]],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "asset-2",
    title: "Nocturne Keys",
    description: "Moody piano phrases for trailers and scores.",
    price: 19,
    currency: "USD",
    mediaType: "audio",
    previewUrl: "https://example.com/previews/nocturne-keys.mp3",
    creator: creators[0],
    tags: [tags[1]],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const cart: Cart = {
  id: "cart-1",
  userId: "user-1",
  currency: "USD",
  items: [
    {
      id: "cart-item-1",
      asset: {
        id: assets[0].id,
        title: assets[0].title,
        price: assets[0].price,
        currency: assets[0].currency,
        mediaType: assets[0].mediaType,
        previewUrl: assets[0].previewUrl,
      },
      quantity: 1,
    },
  ],
  subtotal: assets[0].price,
};

export const orders = [
  {
    id: "order-1",
    userId: cart.userId,
    items: cart.items,
    currency: "USD",
    total: cart.subtotal,
    createdAt: new Date().toISOString(),
  },
];
