import { useState } from 'react';
import { Plus, Search, SlidersHorizontal } from 'lucide-react';
import { ListingCard } from './components/ListingCard';
import { CreateListingModal } from './components/CreateListingModal';
import { ListingDetail } from './components/ListingDetail';
import { PurchaseModal } from './components/PurchaseModal';
import { useFavorites } from '@/hooks/useFavorites';
import { useListings } from '@/hooks/useListings';
import { CATEGORIES, type Listing } from '@/types/listing';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Все категории');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [showFilters, setShowFilters] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [purchaseModal, setPurchaseModal] = useState<{ isOpen: boolean; listing?: Listing }>({
    isOpen: false,
  });

  const { favorites, toggleFavorite } = useFavorites();
  const { listings, loading, error, addListing, updateQuery } = useListings();

  const applyFilters = () => {
    updateQuery({
      search: searchQuery || undefined,
      category: selectedCategory,
      minPrice: priceRange.min ? parseFloat(priceRange.min) : undefined,
      maxPrice: priceRange.max ? parseFloat(priceRange.max) : undefined,
    });
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    updateQuery({
      search: value || undefined,
      category: selectedCategory,
      minPrice: priceRange.min ? parseFloat(priceRange.min) : undefined,
      maxPrice: priceRange.max ? parseFloat(priceRange.max) : undefined,
    });
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    updateQuery({
      search: searchQuery || undefined,
      category,
      minPrice: priceRange.min ? parseFloat(priceRange.min) : undefined,
      maxPrice: priceRange.max ? parseFloat(priceRange.max) : undefined,
    });
  };

  const handlePriceChange = (field: 'min' | 'max', value: string) => {
    const next = { ...priceRange, [field]: value };
    setPriceRange(next);
    updateQuery({
      search: searchQuery || undefined,
      category: selectedCategory,
      minPrice: next.min ? parseFloat(next.min) : undefined,
      maxPrice: next.max ? parseFloat(next.max) : undefined,
    });
  };

  const handleCreateListing = async (
    newListing: Parameters<typeof addListing>[0],
  ) => {
    await addListing(newListing);
  };

  const handleBuy = (listing: Listing) => {
    setPurchaseModal({ isOpen: true, listing });
  };

  if (selectedListing) {
    return (
      <>
        <ListingDetail
          listing={selectedListing}
          onBack={() => setSelectedListing(null)}
          onBuy={() => handleBuy(selectedListing)}
        />
        <PurchaseModal
          isOpen={purchaseModal.isOpen}
          onClose={() => {
            setPurchaseModal({ isOpen: false });
            setSelectedListing(null);
          }}
          listingId={purchaseModal.listing?.id || ''}
          listingTitle={purchaseModal.listing?.title || ''}
          price={purchaseModal.listing?.price || 0}
        />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl">Маркетплейс</h1>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              Создать объявление
            </button>
          </div>

          <div className="flex gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Поиск объявлений..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 border rounded-lg transition-colors ${
                showFilters ? 'bg-blue-50 border-blue-300' : 'hover:bg-gray-50'
              }`}
            >
              <SlidersHorizontal className="w-5 h-5" />
              Фильтры
            </button>
          </div>

          {showFilters && (
            <div className="mt-4 p-4 bg-gray-50 rounded-lg space-y-4">
              <div>
                <label className="block text-sm mb-2">Категория</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => handleCategoryChange(e.target.value)}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2">Цена от ($)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="0"
                    value={priceRange.min}
                    onChange={(e) => handlePriceChange('min', e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Цена до ($)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="Без ограничений"
                    value={priceRange.max}
                    onChange={(e) => handlePriceChange('max', e.target.value)}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={applyFilters}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                Применить фильтры
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {error}
          </div>
        )}

        <div className="mb-6 flex items-center justify-between">
          <p className="text-gray-600">
            Найдено объявлений: <strong>{loading ? '…' : listings.length}</strong>
          </p>
        </div>

        {loading ? (
          <div className="text-center py-16 text-gray-500">Загрузка объявлений…</div>
        ) : listings.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Объявления не найдены</p>
            <p className="text-gray-400 mt-2">Попробуйте изменить параметры поиска</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {listings.map((listing) => (
              <ListingCard
                key={listing.id}
                {...listing}
                isFavorite={favorites.has(listing.id)}
                onFavoriteToggle={toggleFavorite}
                onClick={() => setSelectedListing(listing)}
              />
            ))}
          </div>
        )}
      </main>

      <CreateListingModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateListing}
      />
    </div>
  );
}
