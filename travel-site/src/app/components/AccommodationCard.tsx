import { Hotel, Star, Wifi, Coffee, MapPin } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface AccommodationCardProps {
  name: string;
  type: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  amenities: string[];
  location: string;
}

export function AccommodationCard({ name, type, description, image, rating, price, amenities, location }: AccommodationCardProps) {
  const amenityIcons: { [key: string]: any } = {
    'Wi-Fi': Wifi,
    'Café da manhã': Coffee,
  };

  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-56">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
          <Hotel className="w-4 h-4 mr-1" />
          {type}
        </div>
        <div className="absolute bottom-3 right-3 bg-white px-4 py-2 rounded-lg shadow-lg">
          <div className="text-xs text-gray-600">Por noite</div>
          <div className="text-lg font-bold text-blue-600">{price}</div>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-semibold text-gray-900">{name}</h3>
          <div className="flex items-center bg-blue-50 px-2 py-1 rounded">
            <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
            <span className="font-semibold text-sm">{rating}</span>
          </div>
        </div>
        <div className="flex items-center text-sm text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          {location}
        </div>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex flex-wrap gap-2">
          {amenities.map((amenity, index) => {
            const Icon = amenityIcons[amenity] || null;
            return (
              <span key={index} className="flex items-center bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">
                {Icon && <Icon className="w-3 h-3 mr-1" />}
                {amenity}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}
