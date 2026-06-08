/**
 * ============================================================================
 * API ENDPOINTS — контракт для бэкенда (api-gateway)
 * ============================================================================
 *
 * Base URL: VITE_API_URL (по умолчанию `/api`, проксируется на localhost:8080)
 *
 * ── LISTINGS (объявления) ──────────────────────────────────────────────────
 *
 * GET /listings
 *   Query: search?, category?, minPrice?, maxPrice?
 *   Response 200: Listing[]
 *   Используется: главная страница, фильтры и поиск
 *
 * GET /listings/:id
 *   Response 200: Listing
 *   Response 404: { error: string }
 *   Используется: страница детали объявления
 *
 * POST /listings
 *   Body: { title, description, price, category, location, image }
 *   Response 201: Listing
 *   Используется: модалка «Создать объявление»
 *
 * ── FAVORITES (избранное) ──────────────────────────────────────────────────
 *
 * GET /favorites
 *   Response 200: string[]  (массив id объявлений)
 *   Используется: загрузка избранного при старте
 *
 * POST /favorites/:listingId
 *   Response 204
 *   Используется: кнопка ♥ на карточке
 *
 * DELETE /favorites/:listingId
 *   Response 204
 *   Используется: кнопка ♥ на карточке (снять)
 *
 * ── PURCHASES (покупки) ────────────────────────────────────────────────────
 *
 * POST /purchases
 *   Body: { listingId: string }
 *   Response 201: PurchaseResult
 *   Используется: кнопка «Купить» → PurchaseModal
 *
 * ============================================================================
 */

export const ENDPOINTS = {
  listings: '/listings',
  listingById: (id: string) => `/listings/${id}`,
  favorites: '/favorites',
  favoriteById: (id: string) => `/favorites/${id}`,
  purchases: '/purchases',
} as const;
