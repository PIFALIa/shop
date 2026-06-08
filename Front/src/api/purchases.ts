import { USE_MOCK } from '@/config';
import type { PurchaseResult } from '@/types/listing';
import { apiRequest } from './client';
import { ENDPOINTS } from './endpoints';
import { mockApi } from './mock-data';

/** POST /purchases — оформить покупку */
export async function createPurchase(listingId: string): Promise<PurchaseResult> {
  if (USE_MOCK) return mockApi.purchase(listingId);
  return apiRequest<PurchaseResult>(ENDPOINTS.purchases, {
    method: 'POST',
    body: JSON.stringify({ listingId }),
  });
}
