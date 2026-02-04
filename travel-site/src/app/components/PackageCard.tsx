import { Calendar, Users, Plane } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';

interface PackageCardProps {
  image: string;
  title: string;
  duration: string;
  groupSize: string;
  price: string;
  features: string[];
}

export function PackageCard({ image, title, duration, groupSize, price, features }: PackageCardProps) {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="relative h-56">
        <ImageWithFallback
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
          Oferta
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-semibold text-xl mb-4">{title}</h3>
        <div className="space-y-3 mb-4">
          <div className="flex items-center text-gray-600">
            <Calendar className="w-5 h-5 mr-2 text-blue-600" />
            <span className="text-sm">{duration}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Users className="w-5 h-5 mr-2 text-blue-600" />
            <span className="text-sm">{groupSize}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <Plane className="w-5 h-5 mr-2 text-blue-600" />
            <span className="text-sm">Voo incluído</span>
          </div>
        </div>
        <div className="border-t pt-4">
          <ul className="space-y-2 mb-4">
            {features.map((feature, index) => (
              <li key={index} className="text-sm text-gray-600 flex items-start">
                <span className="text-green-500 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <div className="flex items-center justify-between">
            <div>
              <span className="text-sm text-gray-500">A partir de</span>
              <p className="text-2xl font-bold text-blue-600">{price}</p>
            </div>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
              Ver Detalhes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
