"use client";
import { useQuery } from "@tanstack/react-query";
import { createApiClient } from "@creative-commerce/shared";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";
const apiMode = process.env.NEXT_PUBLIC_API_MODE ?? "real";

export function useCart() {
  return useQuery({
    queryKey: ["cart"],
    queryFn: async () => {
      if (apiMode === "mock") {
        const { cart } = await import("@/mocks/server");
        return cart;
      }
      const client = createApiClient({ baseUrl: apiBase });
      return client.getCart();
    },
  });
}
