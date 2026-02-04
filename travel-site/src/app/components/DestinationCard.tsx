import { MapPin, Star } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface DestinationCardProps {
  image: string;
  title: string;
  location: string;
  rating: number;
  reviews: number;
  price: string;
}

export function DestinationCard({ image, title, location, rating, reviews, price }: DestinationCardProps) {
  return (
    <div className="group cursor-pointer rounded-xl overflow-hidden bg-white shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-48 overflow-hidden">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2">{title}</h3>
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{location}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
            <span className="text-sm font-medium">{rating}</span>
            <span className="text-sm text-gray-500 ml-1">({reviews})</span>
          </div>
          <div className="text-right">
            <span className="text-sm text-gray-500">A partir de</span>
            <p className="font-semibold text-blue-600">{price}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
