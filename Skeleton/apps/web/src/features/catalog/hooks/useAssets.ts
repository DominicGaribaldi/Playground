"use client";
import { useQuery } from "@tanstack/react-query";
import { createApiClient } from "@creative-commerce/shared";
import { SearchAssetsRequest } from "@creative-commerce/shared";

const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1";
const apiMode = process.env.NEXT_PUBLIC_API_MODE ?? "real";

export function useAssets(params?: Partial<SearchAssetsRequest>) {
  return useQuery({
    queryKey: ["assets", params],
    queryFn: async () => {
      if (apiMode === "mock") {
        const { assets } = await import("@/mocks/server");
        return { data: assets, pagination: { page: 1, perPage: assets.length, total: assets.length } };
      }
      const client = createApiClient({ baseUrl: apiBase });
      return client.listAssets(params as SearchAssetsRequest);
    },
  });
}
