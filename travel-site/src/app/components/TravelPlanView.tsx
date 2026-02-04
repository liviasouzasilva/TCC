import { MapPin, Utensils, Hotel, ArrowLeft, Download, Share2 } from 'lucide-react';
import { TravelPlan } from '@/app/utils/travelPlanner';
import { PlaceCard } from './PlaceCard';
import { RestaurantCard } from './RestaurantCard';
import { AccommodationCard } from './AccommodationCard';

interface TravelPlanViewProps {
  plan: TravelPlan;
  preferences: {
    travelStyle: string;
    budget: string;
    travelers: string;
    duration: string;
  };
  onBack: () => void;
}

export function TravelPlanView({ plan, preferences, onBack }: TravelPlanViewProps) {
  const getTravelStyleLabel = (style: string) => {
    const labels: { [key: string]: string } = {
      caseiro: 'Caseiro',
      aventureiro: 'Aventureiro',
      turistico: 'Turístico'
    };
    return labels[style] || style;
  };

  const getBudgetLabel = (budget: string) => {
    const labels: { [key: string]: string } = {
      economico: 'Econômico',
      moderado: 'Moderado',
      luxo: 'Luxo'
    };
    return labels[budget] || budget;
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-blue-100 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Voltar ao questionário
          </button>
          
          <h1 className="text-4xl font-bold mb-4">Seu Roteiro Personalizado</h1>
          <p className="text-xl text-blue-100 mb-6">
            Baseado nas suas preferências, criamos o guia perfeito para sua viagem
          </p>
          
          {/* Preferences Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-blue-100 text-sm mb-1">Estilo</div>
              <div className="font-semibold">{getTravelStyleLabel(preferences.travelStyle)}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-blue-100 text-sm mb-1">Orçamento</div>
              <div className="font-semibold">{getBudgetLabel(preferences.budget)}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-blue-100 text-sm mb-1">Viajantes</div>
              <div className="font-semibold capitalize">{preferences.travelers}</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4">
              <div className="text-blue-100 text-sm mb-1">Duração</div>
              <div className="font-semibold">{preferences.duration} dias</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 mt-6">
            <button className="flex items-center bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition-colors font-semibold">
              <Download className="w-5 h-5 mr-2" />
              Exportar PDF
            </button>
            <button className="flex items-center bg-white/10 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/20 transition-colors font-semibold">
              <Share2 className="w-5 h-5 mr-2" />
              Compartilhar
            </button>
          </div>
        </div>
      </div>

      {/* Accommodations Section */}
      {plan.accommodations.length > 0 && (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center mb-8">
              <div className="bg-purple-100 p-3 rounded-lg mr-4">
                <Hotel className="w-8 h-8 text-purple-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Onde Ficar</h2>
                <p className="text-gray-600">Acomodações selecionadas para você</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plan.accommodations.map((accommodation, index) => (
                <AccommodationCard key={index} {...accommodation} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Places Section */}
      {plan.places.length > 0 && (
        <section className="py-12 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center mb-8">
              <div className="bg-blue-100 p-3 rounded-lg mr-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">O Que Visitar</h2>
                <p className="text-gray-600">Lugares imperdíveis para sua viagem</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plan.places.map((place, index) => (
                <PlaceCard key={index} {...place} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Restaurants Section */}
      {plan.restaurants.length > 0 && (
        <section className="py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center mb-8">
              <div className="bg-orange-100 p-3 rounded-lg mr-4">
                <Utensils className="w-8 h-8 text-orange-600" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-gray-900">Onde Comer</h2>
                <p className="text-gray-600">Restaurantes recomendados</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {plan.restaurants.map((restaurant, index) => (
                <RestaurantCard key={index} {...restaurant} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Tips Section */}
      <section className="py-12 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Dicas Importantes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-semibold text-lg mb-2">Mantenha Contato</h3>
              <p className="text-sm text-gray-600">Tenha sempre um chip local ou internet para usar mapas e apps de transporte</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-3">💰</div>
              <h3 className="font-semibold text-lg mb-2">Dinheiro</h3>
              <p className="text-sm text-gray-600">Leve uma mistura de dinheiro em espécie e cartão. Avise seu banco sobre a viagem</p>
            </div>
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="text-4xl mb-3">🎒</div>
              <h3 className="font-semibold text-lg mb-2">Documentos</h3>
              <p className="text-sm text-gray-600">Faça cópias digitais de documentos importantes e guarde na nuvem</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
