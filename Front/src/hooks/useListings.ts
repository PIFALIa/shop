import { useCallback, useEffect, useState } from 'react';
import { createListing, fetchListings } from '@/api/listings';
import type { CreateListingInput, Listing, ListingsQuery } from '@/types/listing';

export function useListings(initialQuery: ListingsQuery = {}) {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState<ListingsQuery>(initialQuery);

  const load = useCallback(async (q: ListingsQuery) => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchListings(q);
      setListings(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не удалось загрузить объявления');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load(query);
  }, [load, query]);

  const updateQuery = useCallback((patch: Partial<ListingsQuery>) => {
    setQuery((prev) => ({ ...prev, ...patch }));
  }, []);

  const addListing = useCallback(async (input: CreateListingInput) => {
    const created = await createListing(input);
    setListings((prev) => [created, ...prev]);
    return created;
  }, []);

  return { listings, loading, error, query, updateQuery, addListing, reload: () => load(query) };
}
