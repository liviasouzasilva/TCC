import { places, restaurants, accommodations, Place, Restaurant, Accommodation } from './travelData';

interface TravelPreferences {
  travelStyle: string;
  budget: string;
  travelers: string;
  duration: string;
  interests: string[];
}

export interface TravelPlan {
  places: Place[];
  restaurants: Restaurant[];
  accommodations: Accommodation[];
}

export function generateTravelPlan(preferences: TravelPreferences): TravelPlan {
  // Filter places based on travel style and budget
  const filteredPlaces = places.filter(place => 
    place.travelStyle.includes(preferences.travelStyle) &&
    place.budget.includes(preferences.budget)
  );

  // Filter restaurants based on travel style and budget
  const filteredRestaurants = restaurants.filter(restaurant => 
    restaurant.travelStyle.includes(preferences.travelStyle) &&
    restaurant.budget.includes(preferences.budget)
  );

  // Filter accommodations based on travel style and budget
  const filteredAccommodations = accommodations.filter(accommodation => 
    accommodation.travelStyle.includes(preferences.travelStyle) &&
    accommodation.budget.includes(preferences.budget)
  );

  // Determine number of recommendations based on duration
  let numPlaces = 4;
  let numRestaurants = 4;
  let numAccommodations = 2;

  if (preferences.duration === '3-5') {
    numPlaces = 3;
    numRestaurants = 3;
    numAccommodations = 1;
  } else if (preferences.duration === '7') {
    numPlaces = 4;
    numRestaurants = 4;
    numAccommodations = 2;
  } else if (preferences.duration === '10-14') {
    numPlaces = 5;
    numRestaurants = 5;
    numAccommodations = 2;
  } else if (preferences.duration === '15+') {
    numPlaces = 6;
    numRestaurants = 6;
    numAccommodations = 3;
  }

  // Sort by rating and select top items
  const selectedPlaces = filteredPlaces
    .sort((a, b) => b.rating - a.rating)
    .slice(0, Math.min(numPlaces, filteredPlaces.length));

  const selectedRestaurants = filteredRestaurants
    .sort((a, b) => b.rating - a.rating)
    .slice(0, Math.min(numRestaurants, filteredRestaurants.length));

  const selectedAccommodations = filteredAccommodations
    .sort((a, b) => b.rating - a.rating)
    .slice(0, Math.min(numAccommodations, filteredAccommodations.length));

  return {
    places: selectedPlaces,
    restaurants: selectedRestaurants,
    accommodations: selectedAccommodations
  };
}

export function getTravelStyleDescription(style: string): string {
  const descriptions: { [key: string]: string } = {
    caseiro: 'Perfeito para quem busca conforto e relaxamento',
    aventureiro: 'Para os que amam explorar e se aventurar',
    turistico: 'Focado nos principais pontos turísticos e atrações'
  };
  return descriptions[style] || '';
}

export function getBudgetDescription(budget: string): string {
  const descriptions: { [key: string]: string } = {
    economico: 'Opções acessíveis sem abrir mão da qualidade',
    moderado: 'Equilíbrio entre conforto e preço',
    luxo: 'Experiências premium e exclusivas'
  };
  return descriptions[budget] || '';
}
