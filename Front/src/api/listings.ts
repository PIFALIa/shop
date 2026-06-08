import { USE_MOCK } from '@/config';
import type { CreateListingInput, Listing, ListingsQuery } from '@/types/listing';
import { apiRequest } from './client';
import { ENDPOINTS } from './endpoints';
import { mockApi } from './mock-data';

function buildQuery(params: ListingsQuery): string {
  const search = new URLSearchParams();
  if (params.search) search.set('search', params.search);
  if (params.category && params.category !== 'Все категории') {
    search.set('category', params.category);
  }
  if (params.minPrice != null) search.set('minPrice', String(params.minPrice));
  if (params.maxPrice != null) search.set('maxPrice', String(params.maxPrice));
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

/** GET /listings — список объявлений с фильтрами */
export async function fetchListings(query: ListingsQuery = {}): Promise<Listing[]> {
  if (USE_MOCK) {
    const all = await mockApi.getListings();
    return all.filter((listing) => {
      const matchesSearch =
        !query.search ||
        listing.title.toLowerCase().includes(query.search.toLowerCase()) ||
        listing.description.toLowerCase().includes(query.search.toLowerCase());
      const matchesCategory =
        !query.category ||
        query.category === 'Все категории' ||
        listing.category === query.category;
      const min = query.minPrice ?? 0;
      const max = query.maxPrice ?? Infinity;
      const matchesPrice = listing.price >= min && listing.price <= max;
      return matchesSearch && matchesCategory && matchesPrice;
    });
  }

  return apiRequest<Listing[]>(`${ENDPOINTS.listings}${buildQuery(query)}`);
}

/** GET /listings/:id — одно объявление */
export async function fetchListing(id: string): Promise<Listing> {
  if (USE_MOCK) return mockApi.getListing(id);
  return apiRequest<Listing>(ENDPOINTS.listingById(id));
}

/** POST /listings — создать объявление */
export async function createListing(input: CreateListingInput): Promise<Listing> {
  if (USE_MOCK) return mockApi.createListing(input);
  return apiRequest<Listing>(ENDPOINTS.listings, {
    method: 'POST',
    body: JSON.stringify(input),
  });
}
