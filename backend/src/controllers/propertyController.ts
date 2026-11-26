import { type Request, type Response } from 'express';

const properties = [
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
    lifestyle: { nightlife: 78, schools: 95, parks: 88, transport: 82, restaurants: 90 },
    summary: 'Perfect for a growing family with premium schools nearby and elegant open living spaces.',
    images: [
      'https://images.unsplash.com/photo-1572120360610-d971b9beade5?auto=format&fit=crop&w=1200&q=80',
    ],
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
    lifestyle: { nightlife: 92, schools: 84, parks: 76, transport: 90, restaurants: 93 },
    summary: 'A sleek penthouse offering high-rise living and an effortless lifestyle in the heart of the city.',
    images: [
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
    ],
  },
];

export function getProperties(_req: Request, res: Response) {
  res.json(properties);
}

export function getPropertyById(req: Request, res: Response) {
  const property = properties.find((item) => item.id === req.params.id);
  if (!property) {
    return res.status(404).json({ error: 'Property not found' });
  }
  res.json(property);
}
