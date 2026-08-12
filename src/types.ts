export type Category = 'All' | 'Clothing' | 'Electronics' | 'Footwear' | 'Accessories';

export interface Review {
  id: string;
  productId: string;
  userName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  shippingAddress: string;
  status: 'Delivered' | 'Processing' | 'Shipped';
}

export type TabType = 'home' | 'shop' | 'wishlist' | 'about';


export interface Product {
  id: string;
  name: string;
  category: Exclude<Category, 'All'>;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  description: string;
  inStock: boolean;
  isFeatured?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type SortOption = 'featured' | 'price-low' | 'price-high' | 'rating';

export interface FilterState {
  search: string;
  category: Category;
  sortBy: SortOption;
}

export interface UserProfile {
  name: string;
  initials: string;
  email: string;
  avatarColor?: string;
}
