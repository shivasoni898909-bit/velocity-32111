
import { Car, CarCategory, Testimonial } from './types';

export const CARS: Car[] = [
  {
    id: '1',
    make: 'Volt',
    model: 'Apex Alpha',
    year: 2024,
    price: 125000,
    category: CarCategory.ELECTRIC,
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=1200',
    video: 'https://cdn.pixabay.com/video/2020/09/20/50531-462102146_tiny.mp4',
    description: 'The pinnacle of electric performance with zero emissions and surgical precision.',
    specs: { horsepower: 750, topSpeed: 180, acceleration: '2.4s', range: 420, seating: 4 },
    featured: true
  },
  {
    id: '2',
    make: 'Titan',
    model: 'Goliath X',
    year: 2024,
    price: 89000,
    category: CarCategory.SUV,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=1200',
    video: 'https://cdn.pixabay.com/video/2021/10/25/93248-639536894_tiny.mp4',
    description: 'Unmatched off-road capability wrapped in ultra-premium interior comfort.',
    specs: { horsepower: 600, topSpeed: 145, acceleration: '4.8s', seating: 7 }
  },
  {
    id: '3',
    make: 'Lumina',
    model: 'Solaris',
    year: 2023,
    price: 195000,
    category: CarCategory.LUXURY,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200',
    video: 'https://cdn.pixabay.com/video/2023/10/20/185791-876378415_tiny.mp4',
    description: 'Bespoke elegance for those who demand the finest materials and a whisper-quiet ride.',
    specs: { horsepower: 550, topSpeed: 155, acceleration: '4.2s', seating: 4 },
    featured: true
  },
  {
    id: '4',
    make: 'Racer',
    model: 'Vortex Z',
    year: 2024,
    price: 145000,
    category: CarCategory.SPORTS,
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200',
    video: 'https://cdn.pixabay.com/video/2023/04/17/159235-818671607_tiny.mp4',
    description: 'Raw power meets aerodynamic mastery in this track-focused masterpiece.',
    specs: { horsepower: 820, topSpeed: 215, acceleration: '2.1s', seating: 2 }
  },
  {
    id: '5',
    make: 'Nebula',
    model: 'Ion',
    year: 2024,
    price: 65000,
    category: CarCategory.ELECTRIC,
    image: 'https://images.unsplash.com/photo-1617788138017-80ad42652121?q=80&w=1200',
    video: 'https://cdn.pixabay.com/video/2019/11/04/28557-370591240_tiny.mp4',
    description: 'Efficient urban mobility without compromising on futuristic style.',
    specs: { horsepower: 300, topSpeed: 120, acceleration: '5.5s', range: 310, seating: 5 }
  },
  {
    id: '6',
    make: 'Dynasty',
    model: 'Regency',
    year: 2024,
    price: 240000,
    category: CarCategory.LUXURY,
    image: 'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?q=80&w=1200',
    video: 'https://cdn.pixabay.com/video/2019/02/06/21235-314869389_tiny.mp4',
    description: 'Experience the ultimate status symbol with integrated AI concierge.',
    specs: { horsepower: 620, topSpeed: 160, acceleration: '3.9s', seating: 4 }
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Alexandra Wright',
    role: 'Tech Entrepreneur',
    content: 'The Volt Apex Alpha is the first electric car that truly feels like it has a soul. Velocity Elite made the buying process seamless.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=alexandra'
  },
  {
    id: 't2',
    name: 'Marcus Sterling',
    role: 'Racing Driver',
    content: 'I have driven track cars for 20 years. The Vortex Z performance is simply mind-blowing for a street-legal vehicle.',
    rating: 5,
    avatar: 'https://i.pravatar.cc/150?u=marcus'
  }
];
