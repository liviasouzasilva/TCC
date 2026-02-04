import { MapPin, Clock, Star, DollarSign } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface PlaceCardProps {
  name: string;
  description: string;
  image: string;
  type: string;
  duration: string;
  rating: number;
  price: string;
}

export function PlaceCard({ name, description, image, type, duration, rating, price }: PlaceCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-48">
        <ImageWithFallback
          src={image}
          alt={name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold text-blue-600">
          {type}
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-semibold text-gray-900 mb-2">{name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-gray-600">
              <Clock className="w-4 h-4 mr-1" />
              {duration}
            </div>
            <div className="flex items-center text-gray-600">
              <Star className="w-4 h-4 mr-1 fill-yellow-400 text-yellow-400" />
              {rating}
            </div>
          </div>
          <div className="flex items-center text-blue-600 font-semibold">
            <DollarSign className="w-4 h-4" />
            {price}
          </div>
        </div>
      </div>
    </div>
  );
}
