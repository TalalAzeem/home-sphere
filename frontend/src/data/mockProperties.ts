export type Property = {
  id: string;
  title: string;
  location: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  type: string;
  score: number;
  lifestyle: { nightlife: number; schools: number; parks: number; transport: number; restaurants: number };
  summary: string;
  image: string;
};

export const featuredProperties: Property[] = [
  {
    id: 'p1',
    title: 'Luxury family home in Marina District',
    location: 'San Francisco, CA',
    price: 1895000,
    bedrooms: 4,
    bathrooms: 3,
    area: 2900,
    type: 'Single-family home',
    score: 94,
    lifestyle: {
      nightlife: 78,
      schools: 95,
      parks: 88,
      transport: 82,
      restaurants: 90,
    },
    summary: 'Perfect for a growing family with premium schools nearby and elegant open living spaces.',
    image: 'https://images.unsplash.com/photo-1572120360610-d971b9beade5?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p2',
    title: 'Modern penthouse with city skyline views',
    location: 'Austin, TX',
    price: 1420000,
    bedrooms: 3,
    bathrooms: 2,
    area: 1890,
    type: 'Penthouse',
    score: 89,
    lifestyle: {
      nightlife: 92,
      schools: 84,
      parks: 76,
      transport: 90,
      restaurants: 93,
    },
    summary: 'A sleek penthouse offering high-rise living and an effortless lifestyle in the heart of the city.',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'p3',
    title: 'Serene smart home in green suburbs',
    location: 'Seattle, WA',
    price: 1150000,
    bedrooms: 5,
    bathrooms: 4,
    area: 3200,
    type: 'Smart home',
    score: 91,
    lifestyle: {
      nightlife: 69,
      schools: 96,
      parks: 94,
      transport: 84,
      restaurants: 81,
    },
    summary: 'Ideal long-term investment with lush green spaces, smart home systems, and strong rental appeal.',
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
  },
];
