
export enum CarCategory {
  SUV = 'SUV',
  SPORTS = 'Sports',
  ELECTRIC = 'Electric',
  LUXURY = 'Luxury'
}

export interface CarSpecs {
  horsepower: number;
  topSpeed: number;
  acceleration: string; // e.g. "0-60 in 3.2s"
  range?: number; // For EVs
  seating: number;
}

export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  price: number;
  category: CarCategory;
  image: string;
  video?: string; // Video preview URL
  description: string;
  specs: CarSpecs;
  featured?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}

export interface FilterState {
  category: CarCategory | 'All';
  minPrice: number;
  maxPrice: number;
  search: string;
}
