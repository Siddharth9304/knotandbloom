
export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: 'Apparel' | 'Home' | 'Accessories' | 'Toys';
  image: string;
  colors: string[];
}

export interface CartItem extends Product {
  quantity: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
