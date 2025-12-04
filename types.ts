export interface Laptop {
  id: string;
  name: string;
  brand: string;
  price: number;
  category: 'new' | 'useful' | 'gaming' | 'business';
  specs: {
    cpu: string;
    ram: string;
    storage: string;
    screen: string;
  };
  description: string;
  image: string;
  rating: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export enum ViewState {
  HOME = 'HOME',
  CATALOG = 'CATALOG',
}