import {
  addCartItemRequestSchema,
  assetListResponseSchema,
  assetSchema,
  cartSchema,
  creatorWithAssetsSchema,
  orderSchema,
  searchAssetsRequestSchema,
  type AddCartItemRequest,
} from "../contracts/schemas";

export type ApiClientConfig = {
  baseUrl: string;
  fetchImpl?: typeof fetch;
  authToken?: string;
};

const jsonHeaders = { "Content-Type": "application/json" } as const;

async function handleResponse<T>(res: Response, parser: (data: unknown) => T): Promise<T> {
  if (!res.ok) {
    const message = await res.text();
    throw new Error(`API error ${res.status}: ${message}`);
  }
  const json = await res.json();
  return parser(json);
}

export function createApiClient(config: ApiClientConfig) {
  const fetcher = config.fetchImpl ?? fetch;
  const base = config.baseUrl.replace(/\/$/, "");
  const authHeader = config.authToken ? { Authorization: `Bearer ${config.authToken}` } : {};

  return {
    async listAssets(params?: Partial<AddCartItemRequest>) {
      const search = new URLSearchParams();
      const parsedParams = searchAssetsRequestSchema.partial().parse(params ?? {});
      Object.entries(parsedParams).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          search.append(key, String(value));
        }
      });
      const res = await fetcher(`${base}/assets?${search.toString()}`, {
        headers: { ...jsonHeaders, ...authHeader },
      });
      return handleResponse(res, (data) => assetListResponseSchema.parse(data));
    },

    async getAsset(id: string) {
      const res = await fetcher(`${base}/assets/${id}`, { headers: { ...jsonHeaders, ...authHeader } });
      return handleResponse(res, (data) => assetSchema.parse(data));
    },

    async getCreator(id: string) {
      const res = await fetcher(`${base}/creators/${id}`, { headers: { ...jsonHeaders, ...authHeader } });
      return handleResponse(res, (data) => creatorWithAssetsSchema.parse(data));
    },

    async getCart() {
      const res = await fetcher(`${base}/cart`, { headers: { ...jsonHeaders, ...authHeader } });
      return handleResponse(res, (data) => cartSchema.parse(data));
    },

    async addCartItem(body: AddCartItemRequest) {
      const payload = addCartItemRequestSchema.parse(body);
      const res = await fetcher(`${base}/cart/items`, {
        method: "POST",
        headers: { ...jsonHeaders, ...authHeader },
        body: JSON.stringify(payload),
      });
      return handleResponse(res, (data) => cartSchema.parse(data));
    },

    async removeCartItem(id: string) {
      const res = await fetcher(`${base}/cart/items/${id}`, {
        method: "DELETE",
        headers: { ...jsonHeaders, ...authHeader },
      });
      return handleResponse(res, (data) => cartSchema.parse(data));
    },

    async checkout() {
      const res = await fetcher(`${base}/orders`, {
        method: "POST",
        headers: { ...jsonHeaders, ...authHeader },
      });
      return handleResponse(res, (data) => orderSchema.parse(data));
    },
  };
}
