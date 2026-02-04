import { Utensils, Star, DollarSign, MapPin } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface RestaurantCardProps {
  name: string;
  cuisine: string;
  description: string;
  image: string;
  rating: number;
  priceRange: string;
  address: string;
}

export function RestaurantCard({ name, cuisine, description, image, rating, priceRange, address }: RestaurantCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
          <Utensils className="w-4 h-4 mr-1" />
          {cuisine}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{description}</p>
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          {address}
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
            <span className="font-medium">{rating}</span>
          </div>
          <div className="text-green-600 font-semibold">
            {priceRange}
          </div>
        </div>
      </div>
    </div>
  );
}
