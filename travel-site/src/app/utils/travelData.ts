export interface Place {
  name: string;
  description: string;
  image: string;
  type: string;
  duration: string;
  rating: number;
  price: string;
  travelStyle: string[];
  budget: string[];
}

export interface Restaurant {
  name: string;
  cuisine: string;
  description: string;
  image: string;
  rating: number;
  priceRange: string;
  address: string;
  travelStyle: string[];
  budget: string[];
}

export interface Accommodation {
  name: string;
  type: string;
  description: string;
  image: string;
  rating: number;
  price: string;
  amenities: string[];
  location: string;
  travelStyle: string[];
  budget: string[];
}

export const places: Place[] = [
  {
    name: 'Mirante do Cristo Redentor',
    description: 'Vista panorâmica incrível da cidade. Um dos pontos turísticos mais famosos do mundo.',
    image: 'https://images.unsplash.com/photo-1611501768223-65061dd288c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNldW0lMjBhcnQlMjBnYWxsZXJ5fGVufDF8fHx8MTc2OTQ5NTc5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    type: 'Ponto Turístico',
    duration: '3-4h',
    rating: 4.8,
    price: 'R$ 50',
    travelStyle: ['turistico', 'caseiro'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Trilha da Pedra Bonita',
    description: 'Aventura com vistas espetaculares. Ideal para quem gosta de natureza e desafios.',
    image: 'https://images.unsplash.com/photo-1595368062405-e4d7840cba14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njk1ODk2Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    type: 'Aventura',
    duration: '5-6h',
    rating: 4.9,
    price: 'Grátis',
    travelStyle: ['aventureiro'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Praia de Copacabana',
    description: 'Praia icônica com calçadão famoso. Perfeito para relaxar e curtir o sol.',
    image: 'https://images.unsplash.com/photo-1613759732611-36db157df6cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldCUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njk2MDEwMzF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    type: 'Praia',
    duration: 'Dia todo',
    rating: 4.7,
    price: 'Grátis',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Museu de Arte Moderna',
    description: 'Coleção impressionante de arte contemporânea brasileira e internacional.',
    image: 'https://images.unsplash.com/photo-1611501768223-65061dd288c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNldW0lMjBhcnQlMjBnYWxsZXJ5fGVufDF8fHx8MTc2OTQ5NTc5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    type: 'Cultura',
    duration: '2-3h',
    rating: 4.6,
    price: 'R$ 30',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Parque Nacional',
    description: 'Natureza exuberante com trilhas e cachoeiras. Perfeito para aventureiros.',
    image: 'https://images.unsplash.com/photo-1595368062405-e4d7840cba14?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGhpa2luZyUyMGFkdmVudHVyZXxlbnwxfHx8fDE3Njk1ODk2Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    type: 'Natureza',
    duration: 'Dia todo',
    rating: 4.8,
    price: 'R$ 25',
    travelStyle: ['aventureiro'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Centro Histórico',
    description: 'Arquitetura colonial preservada com museus e galerias de arte.',
    image: 'https://images.unsplash.com/photo-1611501768223-65061dd288c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNldW0lMjBhcnQlMjBnYWxsZXJ5fGVufDF8fHx8MTc2OTQ5NTc5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    type: 'História',
    duration: '4-5h',
    rating: 4.5,
    price: 'Grátis',
    travelStyle: ['turistico', 'caseiro'],
    budget: ['economico', 'moderado', 'luxo']
  }
];

export const restaurants: Restaurant[] = [
  {
    name: 'Restaurante Gourmet Vista Mar',
    cuisine: 'Frutos do Mar',
    description: 'Culinária sofisticada com vista para o oceano. Menu degustação imperdível.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3Njk1MDI2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.8,
    priceRange: 'R$ 150-250',
    address: 'Av. Atlântica, 123',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['moderado', 'luxo']
  },
  {
    name: 'Café da Praça',
    cuisine: 'Cafeteria',
    description: 'Ambiente aconchegante com cafés especiais e doces artesanais.',
    image: 'https://images.unsplash.com/photo-1708461646032-5743c250ac77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY5NjAxMDI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    priceRange: 'R$ 30-60',
    address: 'Rua das Flores, 45',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Mercado de Rua',
    cuisine: 'Comida de Rua',
    description: 'Variedade incrível de pratos locais em barracas autênticas.',
    image: 'https://images.unsplash.com/photo-1524584830732-b69165ddba9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHJlZXQlMjBmb29kJTIwbWFya2V0fGVufDF8fHx8MTc2OTU5ODQxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    priceRange: 'R$ 15-40',
    address: 'Praça Central',
    travelStyle: ['aventureiro', 'turistico'],
    budget: ['economico', 'moderado']
  },
  {
    name: 'Bistrô do Chef',
    cuisine: 'Contemporânea',
    description: 'Pratos autorais do chef premiado com ingredientes locais.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3Njk1MDI2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    priceRange: 'R$ 120-200',
    address: 'Rua Gourmet, 78',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['moderado', 'luxo']
  },
  {
    name: 'Churrascaria Tradicional',
    cuisine: 'Brasileira',
    description: 'Rodízio completo com carnes nobres e buffet variado.',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5lJTIwZGluaW5nJTIwcmVzdGF1cmFudHxlbnwxfHx8fDE3Njk1MDI2NTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    priceRange: 'R$ 80-120',
    address: 'Av. Principal, 234',
    travelStyle: ['aventureiro', 'turistico', 'caseiro'],
    budget: ['economico', 'moderado', 'luxo']
  },
  {
    name: 'Pizza na Pedra',
    cuisine: 'Italiana',
    description: 'Pizzas artesanais em forno a lenha com massa fermentada.',
    image: 'https://images.unsplash.com/photo-1708461646032-5743c250ac77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3p5JTIwY2FmZSUyMHJlc3RhdXJhbnR8ZW58MXx8fHwxNzY5NjAxMDI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.5,
    priceRange: 'R$ 50-90',
    address: 'Rua Italiana, 56',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['economico', 'moderado']
  }
];

export const accommodations: Accommodation[] = [
  {
    name: 'Hotel Boutique Centro',
    type: 'Hotel',
    description: 'Hotel charmoso no coração da cidade com decoração moderna e atendimento personalizado.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY5NDc5NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.7,
    price: 'R$ 350',
    amenities: ['Wi-Fi', 'Café da manhã', 'Piscina', 'Academia'],
    location: 'Centro',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['moderado', 'luxo']
  },
  {
    name: 'Hostel dos Viajantes',
    type: 'Hostel',
    description: 'Ambiente descontraído e social, perfeito para mochileiros e aventureiros.',
    image: 'https://images.unsplash.com/photo-1688504087674-43c79cf49a84?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidWRnZXQlMjBob3N0ZWx8ZW58MXx8fHwxNzY5NjAxMDM1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.5,
    price: 'R$ 80',
    amenities: ['Wi-Fi', 'Cozinha compartilhada', 'Área comum'],
    location: 'Zona Boêmia',
    travelStyle: ['aventureiro'],
    budget: ['economico']
  },
  {
    name: 'Resort Beira-Mar',
    type: 'Resort',
    description: 'Complexo all-inclusive com praia privativa, spa e restaurantes gourmet.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY5NDc5NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.9,
    price: 'R$ 850',
    amenities: ['Wi-Fi', 'Café da manhã', 'Piscina', 'Spa', 'Praia privativa'],
    location: 'Orla',
    travelStyle: ['caseiro'],
    budget: ['luxo']
  },
  {
    name: 'Pousada Família',
    type: 'Pousada',
    description: 'Aconchegante pousada familiar com quartos confortáveis e café da manhã caseiro.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY5NDc5NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.6,
    price: 'R$ 180',
    amenities: ['Wi-Fi', 'Café da manhã', 'Estacionamento'],
    location: 'Bairro Residencial',
    travelStyle: ['caseiro', 'turistico'],
    budget: ['economico', 'moderado']
  },
  {
    name: 'Hotel Executivo',
    type: 'Hotel',
    description: 'Hotel moderno com foco em conforto e praticidade para viajantes.',
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMHJvb218ZW58MXx8fHwxNzY5NDc5NDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    rating: 4.4,
    price: 'R$ 280',
    amenities: ['Wi-Fi', 'Café da manhã', 'Business center'],
    location: 'Centro Empresarial',
    travelStyle: ['turistico'],
    budget: ['moderado']
  }
];
