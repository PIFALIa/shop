import { useCallback, useEffect, useState } from 'react';
import { addFavorite, fetchFavorites, removeFavorite } from '@/api/favorites';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetchFavorites()
      .then((ids) => {
        if (!cancelled) setFavorites(new Set(ids));
      })
      .catch(console.error)
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    let wasFavorite = false;

    setFavorites((prev) => {
      wasFavorite = prev.has(id);
      const next = new Set(prev);
      if (wasFavorite) next.delete(id);
      else next.add(id);
      return next;
    });

    try {
      if (wasFavorite) await removeFavorite(id);
      else await addFavorite(id);
    } catch (error) {
      setFavorites((prev) => {
        const next = new Set(prev);
        if (wasFavorite) next.add(id);
        else next.delete(id);
        return next;
      });
      console.error(error);
    }
  }, []);

  return { favorites, loading, toggleFavorite, isFavorite: (id: string) => favorites.has(id) };
}
