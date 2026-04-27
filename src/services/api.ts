/**
 * API Service
 * Centralized API communication layer with mock data support
 */

import axios, { AxiosInstance } from 'axios';
import { API_CONFIG } from '../constants';
import {
    ApiResponse,
    Category,
    MenuItem,
    Order,
    Restaurant,
    User
} from '../types';
import {
    mockCategories,
    mockMenuItems,
    mockOrders,
    mockRestaurant,
    mockUser
} from './mockData';

class ApiService {
  private client: AxiosInstance;
  private useMockData: boolean = true; // Set to false when backend is ready

  constructor() {
    this.client = axios.create({
      baseURL: API_CONFIG.BASE_URL,
      timeout: API_CONFIG.TIMEOUT,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor
    this.client.interceptors.request.use(
      (config) => {
        // Add auth token if available
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Response interceptor
    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Handle unauthorized access
          this.clearAuthToken();
        }
        return Promise.reject(error);
      }
    );
  }

  private getAuthToken(): string | null {
    // Implement token retrieval from storage
    return null;
  }

  private clearAuthToken(): void {
    // Implement token clearing
  }

  private mockDelay(): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, 500));
  }

  // Authentication APIs
  async login(email: string, password: string): Promise<ApiResponse<{ user: User; token: string }>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: true,
        data: {
          user: mockUser,
          token: 'mock-jwt-token-12345',
        },
      };
    }
    const response = await this.client.post('/auth/login', { email, password });
    return response.data;
  }

  async register(data: { name: string; email: string; password: string; phone?: string }): Promise<ApiResponse<{ user: User; token: string }>> {
    if (this.useMockData) {
      await this.mockDelay();
      return {
        success: true,
        data: {
          user: { ...mockUser, ...data, id: Date.now().toString() },
          token: 'mock-jwt-token-12345',
        },
      };
    }
    const response = await this.client.post('/auth/register', data);
    return response.data;
  }

  async forgotPassword(email: string): Promise<ApiResponse<void>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: undefined };
    }
    const response = await this.client.post('/auth/forgot-password', { email });
    return response.data;
  }

  // Restaurant APIs
  async getRestaurant(id: string): Promise<ApiResponse<Restaurant>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: mockRestaurant };
    }
    const response = await this.client.get(`/restaurants/${id}`);
    return response.data;
  }

  async getRestaurantByTable(tableId: string): Promise<ApiResponse<Restaurant>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: mockRestaurant };
    }
    const response = await this.client.get(`/restaurants/table/${tableId}`);
    return response.data;
  }

  // Category APIs
  async getCategories(restaurantId: string): Promise<ApiResponse<Category[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: mockCategories };
    }
    const response = await this.client.get(`/restaurants/${restaurantId}/categories`);
    return response.data;
  }

  // Menu APIs
  async getMenuItems(restaurantId: string, categoryId?: string): Promise<ApiResponse<MenuItem[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      const items = categoryId 
        ? mockMenuItems.filter(item => item.categoryId === categoryId)
        : mockMenuItems;
      return { success: true, data: items };
    }
    const response = await this.client.get(`/restaurants/${restaurantId}/menu`, {
      params: { categoryId },
    });
    return response.data;
  }

  async getMenuItem(id: string): Promise<ApiResponse<MenuItem>> {
    if (this.useMockData) {
      await this.mockDelay();
      const item = mockMenuItems.find(item => item.id === id);
      if (!item) throw new Error('Item not found');
      return { success: true, data: item };
    }
    const response = await this.client.get(`/menu/${id}`);
    return response.data;
  }

  async searchMenuItems(query: string, restaurantId: string): Promise<ApiResponse<MenuItem[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      const items = mockMenuItems.filter(item => 
        item.name.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      );
      return { success: true, data: items };
    }
    const response = await this.client.get(`/restaurants/${restaurantId}/menu/search`, {
      params: { q: query },
    });
    return response.data;
  }

  // Order APIs
  async createOrder(orderData: Partial<Order>): Promise<ApiResponse<Order>> {
    if (this.useMockData) {
      await this.mockDelay();
      const newOrder: Order = {
        ...mockOrders[0],
        ...orderData,
        id: Date.now().toString(),
        orderNumber: `ORD-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as Order;
      return { success: true, data: newOrder };
    }
    const response = await this.client.post('/orders', orderData);
    return response.data;
  }

  async getOrders(userId: string): Promise<ApiResponse<Order[]>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: mockOrders };
    }
    const response = await this.client.get(`/users/${userId}/orders`);
    return response.data;
  }

  async getOrder(orderId: string): Promise<ApiResponse<Order>> {
    if (this.useMockData) {
      await this.mockDelay();
      const order = mockOrders.find(o => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return { success: true, data: order };
    }
    const response = await this.client.get(`/orders/${orderId}`);
    return response.data;
  }

  async cancelOrder(orderId: string): Promise<ApiResponse<Order>> {
    if (this.useMockData) {
      await this.mockDelay();
      const order = mockOrders.find(o => o.id === orderId);
      if (!order) throw new Error('Order not found');
      return { success: true, data: { ...order, status: 'cancelled' as any } };
    }
    const response = await this.client.post(`/orders/${orderId}/cancel`);
    return response.data;
  }

  // User APIs
  async getProfile(): Promise<ApiResponse<User>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: mockUser };
    }
    const response = await this.client.get('/users/profile');
    return response.data;
  }

  async updateProfile(data: Partial<User>): Promise<ApiResponse<User>> {
    if (this.useMockData) {
      await this.mockDelay();
      return { success: true, data: { ...mockUser, ...data } };
    }
    const response = await this.client.put('/users/profile', data);
    return response.data;
  }
}

export default new ApiService();
