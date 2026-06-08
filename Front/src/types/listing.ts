export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  location: string;
  category: string;
  createdAt: string;
}

export type CreateListingInput = Omit<Listing, 'id' | 'createdAt'>;

export interface ListingsQuery {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface PurchaseInput {
  listingId: string;
}

export interface PurchaseResult {
  id: string;
  listingId: string;
  listingTitle: string;
  price: number;
  purchasedAt: string;
}

export const CATEGORIES = [
  'Все категории',
  'Электроника',
  'Одежда',
  'Мебель',
  'Автомобили',
  'Недвижимость',
  'Хобби и спорт',
  'Книги',
  'Другое',
] as const;

export const LISTING_CATEGORIES = CATEGORIES.filter((c) => c !== 'Все категории');
