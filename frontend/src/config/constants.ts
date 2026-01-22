export const ROUTES = {
  HOME: "/",
  ITEMS: "/items",
  ITEM_DETAIL: "/items/:id",
} as const;

export const API_ENDPOINTS = {
  ITEMS: "/api/items",
  ITEM_DETAIL: (id: string) => `/api/items/${id}`,
} as const;

export const SEARCH_PARAMS = {
  QUERY: "search",
  CATEGORY: "category",
} as const;

export const DEFAULT_QUERIES = [
  "celular",
  "notebook",
  "auriculares",
  "cámara",
  "zapatillas",
  "reloj",
  "tablet",
  "mochila",
] as const;

export const CONDITION_MAP = {
  new: "new",
  used: "used",
  refurbished: "refurbished",
} as const;

export const UI = {
  MAX_VISIBLE_RESULTS: 4,
  PRODUCT_IMAGE_SIZE: 180,
  DETAIL_IMAGE_SIZE: 500,
} as const;
