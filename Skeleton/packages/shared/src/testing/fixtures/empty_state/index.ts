import { type Asset, type Cart } from "../../contracts/schemas";

export const assets: Asset[] = [];
export const cart: Cart = {
  id: "cart-empty",
  userId: "user-empty",
  currency: "USD",
  items: [],
  subtotal: 0,
};
