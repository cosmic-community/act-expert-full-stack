export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export type Platform = 'PC' | 'PS5' | 'Xbox' | 'Switch';
export type PaymentStatus = 'Pending' | 'Paid' | 'Failed' | 'Refunded';

export interface Genre extends CosmicObject {
  type: 'genres';
  metadata: {
    name?: string;
    description?: string;
  };
}

export interface Game extends CosmicObject {
  type: 'games';
  metadata: {
    title?: string;
    poster?: {
      url: string;
      imgix_url: string;
    };
    screenshots?: Array<{
      url: string;
      imgix_url: string;
    }>;
    description?: string;
    price?: number;
    discount_price?: number;
    platforms?: string[];
    genre?: Genre;
    system_requirements?: string;
    trending?: boolean;
  };
}

export interface Order extends CosmicObject {
  type: 'orders';
  metadata: {
    order_number?: string;
    customer_name?: string;
    customer_email?: string;
    games_ordered?: string;
    total_amount?: number;
    payment_status?: PaymentStatus;
    contact_phone?: string;
    order_date?: string;
  };
}

export interface CartItem {
  id: string;
  slug: string;
  title: string;
  price: number;
  posterUrl: string;
  quantity: number;
}

export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

export function isGame(obj: CosmicObject): obj is Game {
  return obj.type === 'games';
}

export function isGenre(obj: CosmicObject): obj is Genre {
  return obj.type === 'genres';
}