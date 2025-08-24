import { Document, Types } from "mongoose";
import { Socket } from "socket.io";
import { OrderStatus, PaymentMethod, PaymentStatus, UserRole } from "../enum";

/* =======================
   USER
======================= */
export interface IUser extends Document {
  username: string;
  email: string;
  password: string;
  role: UserRole; // "admin" | "user"
  phone?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidatePassword: string): Promise<boolean>;
}

/* =======================
     ADDRESS
  ======================= */
export interface IAddress extends Document {
  userId: Types.ObjectId;
  name: string; // "Home", "Work", etc.
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phone?: string;
  isDefault: boolean;
  createdAt: Date;
  updatedAt: Date;
}

/* =======================
     CART
  ======================= */
export interface ICartItem {
  productId: Types.ObjectId;
  quantity: number;
}

export interface ICart extends Document {
  userId: Types.ObjectId;
  items: ICartItem[];
  createdAt: Date;
  updatedAt: Date;
}

/* =======================
     ORDER
  ======================= */
export interface IOrderItem {
  productId: Types.ObjectId;
  quantity: number;
  price: number; // snapshot at purchase time
}

export interface IOrder extends Document {
  userId: Types.ObjectId;
  items: IOrderItem[];
  shippingAddress: Types.ObjectId; // reference Address
  totalAmount: number;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentMethod: PaymentMethod;
  createdAt: Date;
  updatedAt: Date;
}

/* =======================
     WISHLIST
  ======================= */
export interface IWishlist extends Document {
  userId: Types.ObjectId;
  products: Types.ObjectId[];
  createdAt: Date;
  updatedAt: Date;
}

export interface CustomSocket extends Socket {
  userId?: string;
  username?: string;
}

export interface AuthPayload {
  userId: string;
  username: string;
}

export interface JoinRoomData {
  room: string;
  username: string;
}

export interface SendMessageData {
  text: string;
  room: string;
  user: string;
}

export interface TypingData {
  room: string;
  username: string;
}

export interface BaseResp<T = any> {
  success: boolean;
  message?: string;
  data?: T;
  error?: string;
}
