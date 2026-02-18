import type { CartItem } from "./cart";

export type PaymentMethod = "momo_mtn" | "momo_vodafone" | "momo_airteltigo";
export type PaymentStatus = "unpaid" | "submitted" | "verified";
export type OrderStatus = "pending" | "confirmed" | "processing" | "shipped" | "delivered";

export interface ShippingAddress {
  fullName: string;
  phone: string;
  region: string;
  city: string;
  address: string;
  landmark?: string;
}

export interface PaymentDetails {
  method: PaymentMethod;
  momoNumber: string;
  transactionId: string;
  proofImage?: string;
}

export interface Order {
  id: string;
  orderCode: string;
  items: CartItem[];
  shippingAddress: ShippingAddress;
  payment: PaymentDetails;
  paymentStatus: PaymentStatus;
  status: OrderStatus;
  totalPrice: number;
  createdAt: string;
}
