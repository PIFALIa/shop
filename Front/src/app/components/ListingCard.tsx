import { Heart, MapPin } from 'lucide-react';

interface ListingCardProps {
  id: string;
  title: string;
  price: number;
  image: string;
  location: string;
  category: string;
  isFavorite?: boolean;
  onFavoriteToggle?: (id: string) => void;
  onClick?: () => void;
}

export function ListingCard({
  id,
  title,
  price,
  image,
  location,
  category,
  isFavorite = false,
  onFavoriteToggle,
  onClick,
}: ListingCardProps) {
  return (
    <div
      className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] bg-gray-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            onFavoriteToggle?.(id);
          }}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:scale-110 transition-transform"
        >
          <Heart
            className={`w-5 h-5 ${isFavorite ? 'fill-red-500 text-red-500' : 'text-gray-600'}`}
          />
        </button>
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="flex-1 line-clamp-2 mr-2">{title}</h3>
          <span className="text-blue-600 whitespace-nowrap">${price}</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="px-2 py-1 bg-gray-100 rounded text-xs">{category}</span>
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span className="truncate">{location}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
