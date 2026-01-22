export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
} as const;

export const ERROR_MESSAGES = {
  MISSING_SEARCH_PARAMS: "Se requiere el parámetro 'q' o 'category'",
  MISSING_PRODUCT_ID: "Se requiere el ID del producto",
  PRODUCT_NOT_FOUND: "Producto no encontrado",
  INTERNAL_ERROR: "Error interno del servidor",
  CATEGORIES_FETCH_ERROR: "Error al obtener categorías",
  UNKNOWN_CATEGORY: "Categoría indeterminada",
  UNKNOWN_CITY: "Ciudad desconocida",
  UNKNOWN_STATE: "Provincia desconocida",
} as const;

export const API_ENDPOINTS = {
  SEARCH: "/sites/{siteId}/search",
  ITEM: "/items/{id}",
  ITEM_DESCRIPTION: "/items/{id}/description",
  CATEGORY: "/categories/{id}",
} as const;

export const DEFAULT_CATEGORY = {
  id: "unknown",
  name: ERROR_MESSAGES.UNKNOWN_CATEGORY,
} as const;
