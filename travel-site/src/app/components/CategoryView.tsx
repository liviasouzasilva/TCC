import { ArrowLeft, MapPin, Utensils, Hotel } from 'lucide-react';
import { PlaceCard } from './PlaceCard';
import { RestaurantCard } from './RestaurantCard';
import { AccommodationCard } from './AccommodationCard';
import { TravelPlan } from '@/app/utils/travelPlanner';

interface CategoryViewProps {
  category: 'places' | 'restaurants' | 'accommodations';
  plan: TravelPlan;
  onBack: () => void;
}

export function CategoryView({ category, plan, onBack }: CategoryViewProps) {
  const getCategoryInfo = () => {
    switch (category) {
      case 'places':
        return {
          icon: MapPin,
          title: 'Lugares Incríveis',
          description: 'Explore os melhores pontos turísticos e atrações',
          color: 'blue',
          items: plan.places
        };
      case 'restaurants':
        return {
          icon: Utensils,
          title: 'Restaurantes Top',
          description: 'Saboreie as melhores experiências gastronômicas',
          color: 'orange',
          items: plan.restaurants
        };
      case 'accommodations':
        return {
          icon: Hotel,
          title: 'Acomodações Legais',
          description: 'Hospedagens perfeitas para você',
          color: 'purple',
          items: plan.accommodations
        };
    }
  };

  const info = getCategoryInfo();
  const Icon = info.icon;

  const colorClasses = {
    blue: {
      bg: 'from-blue-600 to-blue-800',
      iconBg: 'bg-blue-100',
      iconText: 'text-blue-600'
    },
    orange: {
      bg: 'from-orange-600 to-orange-800',
      iconBg: 'bg-orange-100',
      iconText: 'text-orange-600'
    },
    purple: {
      bg: 'from-purple-600 to-purple-800',
      iconBg: 'bg-purple-100',
      iconText: 'text-purple-600'
    }
  }[info.color];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className={`bg-gradient-to-r ${colorClasses.bg} text-white py-12 px-4`}>
        <div className="max-w-6xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-white/80 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar ao Dashboard
          </button>
          
          <div className="flex items-center mb-4">
            <div className={`${colorClasses.iconBg} p-4 rounded-2xl mr-4`}>
              <Icon className={`w-12 h-12 ${colorClasses.iconText}`} />
            </div>
            <div>
              <h1 className="text-4xl font-bold mb-2">{info.title}</h1>
              <p className="text-xl text-white/90">{info.description}</p>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 inline-block">
            <p className="text-white/90">
              {info.items.length} {category === 'places' ? 'lugares' : category === 'restaurants' ? 'restaurantes' : 'acomodações'} selecionados para você
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          {info.items.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">
                Nenhuma recomendação disponível no momento. Tente ajustar suas preferências.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category === 'places' && plan.places.map((place, index) => (
                <PlaceCard key={index} {...place} />
              ))}
              {category === 'restaurants' && plan.restaurants.map((restaurant, index) => (
                <RestaurantCard key={index} {...restaurant} />
              ))}
              {category === 'accommodations' && plan.accommodations.map((accommodation, index) => (
                <AccommodationCard key={index} {...accommodation} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
