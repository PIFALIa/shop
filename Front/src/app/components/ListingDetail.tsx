import { ArrowLeft, MapPin, Tag } from 'lucide-react';

import type { Listing } from '@/types/listing';

interface ListingDetailProps {
  listing: Listing;
  onBack: () => void;
  onBuy: () => void;
}

export function ListingDetail({ listing, onBack, onBuy }: ListingDetailProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Назад к объявлениям
          </button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
            <img
              src={listing.image}
              alt={listing.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-6">
            <div>
              <h1 className="text-3xl mb-4">{listing.title}</h1>
              <div className="text-4xl text-blue-600">${listing.price}</div>
            </div>

            <div className="flex flex-wrap gap-3">
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                <Tag className="w-4 h-4 text-gray-600" />
                <span>{listing.category}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg">
                <MapPin className="w-4 h-4 text-gray-600" />
                <span>{listing.location}</span>
              </div>
            </div>

            <div className="border-t pt-6">
              <h2 className="text-lg mb-3">Описание</h2>
              <p className="text-gray-700 whitespace-pre-line">{listing.description}</p>
            </div>

            <div className="text-sm text-gray-500">
              Опубликовано: {new Date(listing.createdAt).toLocaleDateString('ru-RU')}
            </div>

            <button
              onClick={onBuy}
              className="w-full px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-lg"
            >
              Купить
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
