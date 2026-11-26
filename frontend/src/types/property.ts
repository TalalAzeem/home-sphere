export type LifestyleScores = {
  nightlife: number;
  schools: number;
  parks: number;
  transport: number;
  restaurants: number;
};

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
  lifestyle: LifestyleScores;
  summary: string;
  image: string;
  images?: string[];
};
