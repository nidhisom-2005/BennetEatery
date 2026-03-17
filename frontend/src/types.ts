export type Role = 'student' | 'vendor' | 'admin';

export interface User {
  id?: string;
  _id?: string;
  name: string;
  email: string;
  role: Role;
}

export interface Outlet {
  _id: string;
  name: string;
  location: string;
  isOpen: boolean;
}

export interface MenuItem {
  _id: string;
  outletId: string;
  name: string;
  price: number;
  available: boolean;
}

export interface OrderItem {
  menuItemId: string;
  name: string;
  price: number;
  qty: number;
}

export interface Order {
  _id: string;
  userId: string;
  outletId: Outlet;
  items: OrderItem[];
  totalAmount: number;
  status: 'Placed' | 'Preparing' | 'Ready' | 'Picked Up';
  createdAt: string;
}
