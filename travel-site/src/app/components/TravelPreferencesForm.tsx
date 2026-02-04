import { useState } from 'react';
import { Compass, DollarSign, Users, Calendar, Heart, MapPin } from 'lucide-react';

interface TravelPreferences {
  travelStyle: string;
  personality: string;
  budget: string;
  travelers: string;
  duration: string;
  destination: string;
  travelDate: string;
  hasDestination: boolean;
  interests: string[];
}

interface TravelPreferencesFormProps {
  userName: string;
  userGender: string;
  onSubmit: (preferences: TravelPreferences) => void;
}

export function TravelPreferencesForm({ userName, userGender, onSubmit }: TravelPreferencesFormProps) {
  const [preferences, setPreferences] = useState<TravelPreferences>({
    travelStyle: '',
    personality: '',
    budget: '',
    travelers: '',
    duration: '',
    destination: '',
    travelDate: '',
    hasDestination: false,
    interests: []
  });

  const getGreeting = () => {
    if (userGender === 'feminino') {
      return `Bem vinda, ${userName}!`;
    }
    return `Bem vindo, ${userName}!`;
  };

  const handleInterestToggle = (interest: string) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (preferences.travelStyle && preferences.personality && preferences.budget && 
        preferences.travelers && preferences.duration) {
      onSubmit(preferences);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Greeting */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">{getGreeting()}</h2>
          <p className="text-xl text-gray-600">Vamos planejar sua viagem perfeita</p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <Compass className="w-16 h-16 text-blue-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Conte-nos Sobre Você</h3>
            <p className="text-gray-600">Responda algumas perguntas para criar seu roteiro ideal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Destination Type */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Você já sabe para onde quer ir?
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setPreferences({ ...preferences, hasDestination: true })}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    preferences.hasDestination === true
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-gray-900 mb-1">Sim, tenho um destino!</div>
                  <div className="text-sm text-gray-600">Vou informar onde quero ir</div>
                </button>
                <button
                  type="button"
                  onClick={() => setPreferences({ ...preferences, hasDestination: false, destination: '', travelDate: '' })}
                  className={`p-4 rounded-xl border-2 text-left transition-all ${
                    preferences.hasDestination === false
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="font-semibold text-gray-900 mb-1">Ainda não decidi</div>
                  <div className="text-sm text-gray-600">Quero ver opções de pacotes</div>
                </button>
              </div>
            </div>

            {/* Destination and Date (conditional) */}
            {preferences.hasDestination && (
              <div className="space-y-4">
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    <MapPin className="inline w-5 h-5 mr-2" />
                    Para onde você quer ir?
                  </label>
                  <input
                    type="text"
                    value={preferences.destination}
                    onChange={(e) => setPreferences({ ...preferences, destination: e.target.value })}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900"
                    placeholder="Ex: Paris, Tóquio, Rio de Janeiro..."
                  />
                </div>
                <div>
                  <label className="block text-lg font-semibold text-gray-900 mb-4">
                    <Calendar className="inline w-5 h-5 mr-2" />
                    Quando você planeja viajar?
                  </label>
                  <input
                    type="date"
                    value={preferences.travelDate}
                    onChange={(e) => setPreferences({ ...preferences, travelDate: e.target.value })}
                    className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900"
                  />
                </div>
              </div>
            )}

            {/* Personality */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Como você se definiria?
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { value: 'caseiro', label: 'Caseiro(a)', emoji: '🏠' },
                  { value: 'aventureiro', label: 'Aventureiro(a)', emoji: '🏔️' },
                  { value: 'festeiro', label: 'Festeiro(a)', emoji: '🎉' },
                  { value: 'cultural', label: 'Cultural', emoji: '🎨' },
                  { value: 'gourmet', label: 'Gourmet', emoji: '🍽️' },
                  { value: 'esportista', label: 'Esportista', emoji: '⚽' }
                ].map(option => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => setPreferences({ ...preferences, personality: option.value })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      preferences.personality === option.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="text-2xl mb-1">{option.emoji}</div>
                    <div className="font-semibold text-sm">{option.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Travel Style */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                Qual tipo de viagem você prefere?
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { value: 'caseiro', label: 'Relaxante', desc: 'Conforto e descanso' },
                  { value: 'aventureiro', label: 'Aventura', desc: 'Exploração e adrenalina' },
                  { value: 'turistico', label: 'Turístico', desc: 'Pontos famosos' }
                ].map(style => (
                  <button
                    key={style.value}
                    type="button"
                    onClick={() => setPreferences({ ...preferences, travelStyle: style.value })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      preferences.travelStyle === style.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold text-gray-900 mb-1">{style.label}</div>
                    <div className="text-sm text-gray-600">{style.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                <DollarSign className="inline w-5 h-5 mr-2" />
                Qual é o seu orçamento?
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { value: 'economico', label: 'Econômico', desc: 'Até R$ 3.000' },
                  { value: 'moderado', label: 'Moderado', desc: 'R$ 3.000 - R$ 7.000' },
                  { value: 'luxo', label: 'Luxo', desc: 'Acima de R$ 7.000' }
                ].map(budget => (
                  <button
                    key={budget.value}
                    type="button"
                    onClick={() => setPreferences({ ...preferences, budget: budget.value })}
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      preferences.budget === budget.value
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="font-semibold text-gray-900 mb-1">{budget.label}</div>
                    <div className="text-sm text-gray-600">{budget.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Number of Travelers */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                <Users className="inline w-5 h-5 mr-2" />
                Quantas pessoas vão viajar?
              </label>
              <select
                value={preferences.travelers}
                onChange={(e) => setPreferences({ ...preferences, travelers: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900"
              >
                <option value="">Selecione...</option>
                <option value="solo">Solo</option>
                <option value="casal">Casal</option>
                <option value="familia">Família (3-5 pessoas)</option>
                <option value="grupo">Grupo (6+ pessoas)</option>
              </select>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                <Calendar className="inline w-5 h-5 mr-2" />
                Quanto tempo você tem?
              </label>
              <select
                value={preferences.duration}
                onChange={(e) => setPreferences({ ...preferences, duration: e.target.value })}
                className="w-full p-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-600 text-gray-900"
              >
                <option value="">Selecione...</option>
                <option value="3-5">3-5 dias (Final de semana longo)</option>
                <option value="7">7 dias (Uma semana)</option>
                <option value="10-14">10-14 dias (Duas semanas)</option>
                <option value="15+">Mais de 15 dias</option>
              </select>
            </div>

            {/* Interests */}
            <div>
              <label className="block text-lg font-semibold text-gray-900 mb-4">
                <Heart className="inline w-5 h-5 mr-2" />
                O que te interessa? (Selecione até 3)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  'Gastronomia',
                  'História',
                  'Arte e Cultura',
                  'Natureza',
                  'Praia',
                  'Compras',
                  'Vida Noturna',
                  'Esportes',
                  'Fotografia'
                ].map(interest => (
                  <button
                    key={interest}
                    type="button"
                    onClick={() => handleInterestToggle(interest)}
                    disabled={preferences.interests.length >= 3 && !preferences.interests.includes(interest)}
                    className={`p-3 rounded-lg border-2 text-sm transition-all ${
                      preferences.interests.includes(interest)
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-200 hover:border-gray-300 text-gray-700'
                    } disabled:opacity-50 disabled:cursor-not-allowed`}
                  >
                    {interest}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={!preferences.travelStyle || !preferences.personality || !preferences.budget || 
                       !preferences.travelers || !preferences.duration}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-300 disabled:to-gray-300 disabled:cursor-not-allowed text-white py-4 rounded-xl text-lg font-semibold transition-all shadow-lg"
            >
              Descobrir Meu Roteiro Perfeito
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
