export interface Category {
  id: string;
  name: string;
  type: 'delivery' | 'meetup';
  display_order: number;
  created_at: string;
}

export interface Product {
  id: string;
  category_id: string;
  brand_id?: string | null;
  name: string;
  description: string;
  image_url: string | null;
  is_in_stock: boolean;
  stock_quantity?: number;
  stock_qty?: number;
  stock?: number;
  available_stock?: number;
  is_available?: boolean;
  is_new?: boolean;
  is_bestseller?: boolean;
  is_promo?: boolean;
  type: 'delivery' | 'meetup';
  display_order: number;
  fictitious_likes?: number;
  real_likes_count?: number;
  cost_price?: number;
  admin_fee?: number;
  created_at: string;
}

export interface ProductRecharge {
  id: string;
  product_id: string;
  product_name?: string;
  quantity_added: number;
  unit_cost: number;
  total_cost: number;
  admin_fee?: number;
  added_by?: string;
  notes?: string;
  created_at: string;
}

export interface Brand {
  id: string;
  name: string;
  created_at: string;
}

export interface ProductPrice {
  id: string;
  product_id: string;
  quantity: string;
  price: number;
  created_at: string;
}

export interface ShopConfig {
  shopName: string;
  shopDescription: string;
  shopLogo: string;
  shopBanner: string;
  orderManager: string;
  isOpen: boolean;
  isDeliveryEnabled?: boolean;
  isMeetupEnabled: boolean;
  isPostalEnabled?: boolean;
  isVerificationEnabled: boolean;
  welcomeMessage: string;
  infoText: string;
  channelUrl: string;
  managerChatId: string;
  adminId: string;
  isAutoBroadcastEnabled: boolean;
  orderDispatchMode: 'private' | 'group';
  deliveryGroupId: string;
  meetupGroupId: string;
  postalGroupId?: string;
  accentColor?: string;
  backgroundImage?: string;
  privateChannelId?: string;
  redIpChannelId?: string;
  reopenTargetDate?: string;
  reopenMessage?: string;
  autoScheduleEnabled?: boolean;
  openingTime?: string;
  closingTime?: string;
  weeklySchedule?: Record<string, { open: string; close: string; active: boolean }>;
  pointsPerEuro?: number;
  defaultLanguage?: string;
  botButtonColor?: string;
  ultraAdminCode?: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  color: string;
}

export interface CartItem {
  productId: string;
  productName: string;
  brandName?: string;
  priceId: string;
  quantityLabel: string;
  price: number;
  count: number;
}
