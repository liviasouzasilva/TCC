import { MapPin, Utensils, Hotel, Lightbulb, Plane, LogOut } from 'lucide-react';

interface MainDashboardProps {
  userName: string;
  userGender: string;
  preferences: any;
  onSelectCategory: (category: 'places' | 'restaurants' | 'accommodations') => void;
  onLogout: () => void;
}

export function MainDashboard({ userName, userGender, preferences, onSelectCategory, onLogout }: MainDashboardProps) {
  const getGreeting = () => {
    if (userGender === 'feminino') {
      return `Bem vinda, ${userName}!`;
    }
    return `Bem vindo, ${userName}!`;
  };

  const travelTips = [
    {
      icon: '✈️',
      title: 'No Aeroporto',
      tips: [
        'Chegue 2-3 horas antes do voo internacional',
        'Tenha documentos em mãos (passaporte, passagem)',
        'Líquidos em embalagens de até 100ml na bagagem de mão',
        'Carregadores e eletrônicos de fácil acesso para inspeção'
      ]
    },
    {
      icon: '🎒',
      title: 'O Que Levar',
      tips: [
        'Roupas adequadas ao clima do destino',
        'Adaptadores de tomada universais',
        'Cópias de documentos importantes',
        'Kit de primeiros socorros básico'
      ]
    },
    {
      icon: '⚠️',
      title: 'Evite Situações',
      tips: [
        'Não deixe bagagens sem supervisão',
        'Evite exibir objetos de valor em público',
        'Cuidado com golpes comuns em turistas',
        'Não aceite ajuda não solicitada com bagagem'
      ]
    },
    {
      icon: '💡',
      title: 'Dicas Importantes',
      tips: [
        'Faça seguro viagem sempre',
        'Tenha dinheiro local para emergências',
        'Baixe mapas offline no celular',
        'Anote endereço e telefone da embaixada'
      ]
    }
  ];

  return (
    <div 
      className="min-h-screen bg-cover bg-center bg-fixed relative"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1682685796186-1bb4a5655653?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b3JsZCUyMHRyYXZlbCUyMGFkdmVudHVyZSUyMGJhY2tncm91bmR8ZW58MXx8fHwxNzY5NjAxODU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/85 via-purple-900/85 to-pink-900/85" />
      
      <div className="relative z-10">
        {/* Header */}
        <header className="bg-white/10 backdrop-blur-md border-b border-white/20">
          <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Plane className="w-8 h-8 text-white" />
                <span className="text-2xl font-bold text-white">Vambora</span>
              </div>
              <button
                onClick={onLogout}
                className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors"
              >
                <LogOut className="w-5 h-5" />
                <span>Sair</span>
              </button>
            </div>
          </nav>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Greeting */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">{getGreeting()}</h1>
            <p className="text-2xl text-white/90">
              {preferences.hasDestination && preferences.destination 
                ? `Seu roteiro para ${preferences.destination} está pronto!`
                : 'Explore as melhores opções para sua viagem'}
            </p>
            {preferences.travelDate && (
              <p className="text-lg text-white/80 mt-2">
                📅 Data da viagem: {new Date(preferences.travelDate).toLocaleDateString('pt-BR', { 
                  day: '2-digit', 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </p>
            )}
          </div>

          {/* Travel Tips Section */}
          <div className="mb-12">
            <div className="flex items-center justify-center mb-6">
              <Lightbulb className="w-8 h-8 text-yellow-300 mr-3" />
              <h2 className="text-3xl font-bold text-white">Dicas Importantes de Viagem</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {travelTips.map((category, index) => (
                <div key={index} className="bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                  <div className="text-4xl mb-3">{category.icon}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{category.title}</h3>
                  <ul className="space-y-2">
                    {category.tips.map((tip, tipIndex) => (
                      <li key={tipIndex} className="text-sm text-gray-700 flex items-start">
                        <span className="text-green-500 mr-2 flex-shrink-0">✓</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Main Categories */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Places */}
            <button
              onClick={() => onSelectCategory('places')}
              className="group bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <div className="bg-blue-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <MapPin className="w-10 h-10 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Lugares Incríveis</h3>
              <p className="text-gray-600 mb-4">
                Descubra pontos turísticos, trilhas e atrações imperdíveis
              </p>
              <div className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold group-hover:bg-blue-700 transition-colors">
                Ver Lugares →
              </div>
            </button>

            {/* Restaurants */}
            <button
              onClick={() => onSelectCategory('restaurants')}
              className="group bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <div className="bg-orange-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-orange-200 transition-colors">
                <Utensils className="w-10 h-10 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Restaurantes Top</h3>
              <p className="text-gray-600 mb-4">
                Os melhores restaurantes e experiências gastronômicas
              </p>
              <div className="inline-block bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold group-hover:bg-orange-700 transition-colors">
                Ver Restaurantes →
              </div>
            </button>

            {/* Accommodations */}
            <button
              onClick={() => onSelectCategory('accommodations')}
              className="group bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all transform hover:scale-105"
            >
              <div className="bg-purple-100 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-purple-200 transition-colors">
                <Hotel className="w-10 h-10 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Acomodações Legais</h3>
              <p className="text-gray-600 mb-4">
                Hospedagens perfeitas para seu estilo e orçamento
              </p>
              <div className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold group-hover:bg-purple-700 transition-colors">
                Ver Acomodações →
              </div>
            </button>
          </div>

          {/* Trip Summary */}
          <div className="bg-white/95 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Resumo da Sua Viagem</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <div className="text-sm text-gray-600 mb-1">Personalidade</div>
                <div className="font-semibold text-gray-900 capitalize">{preferences.personality}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Estilo</div>
                <div className="font-semibold text-gray-900 capitalize">{preferences.travelStyle}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Orçamento</div>
                <div className="font-semibold text-gray-900 capitalize">{preferences.budget}</div>
              </div>
              <div>
                <div className="text-sm text-gray-600 mb-1">Duração</div>
                <div className="font-semibold text-gray-900">{preferences.duration} dias</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
