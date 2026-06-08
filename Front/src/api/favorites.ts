import { USE_MOCK } from '@/config';
import { apiRequest } from './client';
import { ENDPOINTS } from './endpoints';
import { mockApi } from './mock-data';

/** GET /favorites — список id избранных объявлений */
export async function fetchFavorites(): Promise<string[]> {
  if (USE_MOCK) return mockApi.getFavorites();
  return apiRequest<string[]>(ENDPOINTS.favorites);
}

/** POST /favorites/:id — добавить в избранное */
export async function addFavorite(listingId: string): Promise<void> {
  if (USE_MOCK) return mockApi.addFavorite(listingId);
  return apiRequest<void>(ENDPOINTS.favoriteById(listingId), { method: 'POST' });
}

/** DELETE /favorites/:id — убрать из избранного */
export async function removeFavorite(listingId: string): Promise<void> {
  if (USE_MOCK) return mockApi.removeFavorite(listingId);
  return apiRequest<void>(ENDPOINTS.favoriteById(listingId), { method: 'DELETE' });
}
