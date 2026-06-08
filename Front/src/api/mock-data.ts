import type { Listing } from '@/types/listing';

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    title: 'iPhone 14 Pro Max 256GB',
    description:
      'Отличное состояние, использовался 6 месяцев. Комплект полный, есть чехол и защитное стекло.',
    price: 899,
    image: 'https://images.unsplash.com/photo-1678652197950-91ea8c0e9412?w=800&auto=format&fit=crop',
    location: 'Москва',
    category: 'Электроника',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Диван-кровать IKEA',
    description:
      'Удобный раскладной диван в идеальном состоянии. Серый цвет, подходит к любому интерьеру.',
    price: 450,
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&auto=format&fit=crop',
    location: 'Санкт-Петербург',
    category: 'Мебель',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'MacBook Pro 16" M2',
    description:
      'Топовая конфигурация: 32GB RAM, 1TB SSD. Куплен год назад, состояние как новый.',
    price: 2299,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&auto=format&fit=crop',
    location: 'Москва',
    category: 'Электроника',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Горный велосипед Trek',
    description:
      'Профессиональный горный велосипед, карбоновая рама, 29 дюймов. Обслуживание пройдено.',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=800&auto=format&fit=crop',
    location: 'Казань',
    category: 'Хобби и спорт',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Кожаная куртка Zara',
    description: 'Натуральная кожа, размер M. Носилась один сезон, отличное состояние.',
    price: 150,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop',
    location: 'Екатеринбург',
    category: 'Одежда',
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Коллекция книг по программированию',
    description: '15 книг по JavaScript, React, Node.js и другим современным технологиям.',
    price: 200,
    image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&auto=format&fit=crop',
    location: 'Новосибирск',
    category: 'Книги',
    createdAt: new Date().toISOString(),
  },
];

const LISTINGS_KEY = 'marketplace-listings';
const FAVORITES_KEY = 'marketplace-favorites';

function readListings(): Listing[] {
  const stored = localStorage.getItem(LISTINGS_KEY);
  if (stored) return JSON.parse(stored) as Listing[];
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(MOCK_LISTINGS));
  return [...MOCK_LISTINGS];
}

function writeListings(listings: Listing[]) {
  localStorage.setItem(LISTINGS_KEY, JSON.stringify(listings));
}

function readFavorites(): Set<string> {
  const stored = localStorage.getItem(FAVORITES_KEY);
  return stored ? new Set(JSON.parse(stored) as string[]) : new Set();
}

function writeFavorites(favorites: Set<string>) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
}

export const mockApi = {
  getListings() {
    return Promise.resolve(readListings());
  },

  getListing(id: string) {
    const listing = readListings().find((l) => l.id === id);
    if (!listing) return Promise.reject(new Error('Not found'));
    return Promise.resolve(listing);
  },

  createListing(input: Omit<Listing, 'id' | 'createdAt'>) {
    const listing: Listing = {
      ...input,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    const updated = [listing, ...readListings()];
    writeListings(updated);
    return Promise.resolve(listing);
  },

  getFavorites() {
    return Promise.resolve([...readFavorites()]);
  },

  addFavorite(id: string) {
    const favorites = readFavorites();
    favorites.add(id);
    writeFavorites(favorites);
    return Promise.resolve();
  },

  removeFavorite(id: string) {
    const favorites = readFavorites();
    favorites.delete(id);
    writeFavorites(favorites);
    return Promise.resolve();
  },

  purchase(listingId: string) {
    const listing = readListings().find((l) => l.id === listingId);
    if (!listing) return Promise.reject(new Error('Not found'));
    return Promise.resolve({
      id: Date.now().toString(),
      listingId,
      listingTitle: listing.title,
      price: listing.price,
      purchasedAt: new Date().toISOString(),
    });
  },
};
