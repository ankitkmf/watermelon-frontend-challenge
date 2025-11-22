import type { Order } from '../types/order';
import { OrderStatus } from '../types/order';

export const initialOrders: Order[] = [
  {
    id: '1',
    customer: 'Ankit Goel',
    location: 'Silicon Ossis, Dubai',
    status: OrderStatus.Pending,
    total: 125,
    createdAt: '2025-11-21T10:30:00Z',
  },
  {
    id: '2',
    customer: 'Rohit Sharma',
    location: 'Karama, Dubai',
    status: OrderStatus.Active,
    total: 90,
    createdAt: '2025-11-22T14:20:00Z',
  },
  {
    id: '3',
    customer: 'Deepak Verma',
    location: 'Al Nahda, Dubai',
    status: OrderStatus.OutForDelivery,
    total: 235,
    createdAt: '2025-11-23T09:15:00Z',
  },
  {
    id: '4',
    customer: 'Vishnu Kumar',
    location: 'Al Barsha, Dubai',
    status: OrderStatus.Delivered,
    total: 156,
    createdAt: '2025-11-24T11:45:00Z',
  },
  {
    id: '5',
    customer: 'Sneha Patel',
    location: 'Al Quoz, Dubai',
    status: OrderStatus.Canceled,
    total: 67,
    createdAt: '2025-11-25T16:00:00Z',
  },
  {
    id: '6',
    customer: 'Dinesh Singh',
    location: 'Al Satwa, Dubai',
    status: OrderStatus.Pending,
    total: 299,
    createdAt: '2025-11-26T08:30:00Z',
  },
];

