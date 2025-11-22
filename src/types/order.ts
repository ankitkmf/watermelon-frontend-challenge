export const OrderStatus = {
  Pending: 'Pending',
  Active: 'Active',
  OutForDelivery: 'Out For Delivery',
  Delivered: 'Delivered',
  Canceled: 'Canceled',
} as const;

export type OrderStatus = (typeof OrderStatus)[keyof typeof OrderStatus];

export interface Order {
  id: string;
  customer: string;
  location: string;
  status: OrderStatus;
  total: number;
  createdAt: string;
}

export type OrderFormData = Omit<Order, 'id' | 'createdAt'>;

