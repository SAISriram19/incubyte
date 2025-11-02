import api from './api';
import { Sweet } from '../types';

export const sweetService = {
  async getAllSweets(): Promise<Sweet[]> {
    const response = await api.get('/sweets');
    return response.data;
  },

  async searchSweets(params: {
    name?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
  }): Promise<Sweet[]> {
    const response = await api.get('/sweets/search', { params });
    return response.data;
  },

  async createSweet(data: Omit<Sweet, 'id' | 'created_at' | 'updated_at'>): Promise<Sweet> {
    const response = await api.post('/sweets', data);
    return response.data;
  },

  async updateSweet(id: number, data: Partial<Sweet>): Promise<Sweet> {
    const response = await api.put(`/sweets/${id}`, data);
    return response.data;
  },

  async deleteSweet(id: number): Promise<void> {
    await api.delete(`/sweets/${id}`);
  },

  async purchaseSweet(id: number, quantity: number): Promise<Sweet> {
    const response = await api.post(`/sweets/${id}/purchase`, { quantity });
    return response.data;
  },

  async restockSweet(id: number, quantity: number): Promise<Sweet> {
    const response = await api.post(`/sweets/${id}/restock`, { quantity });
    return response.data;
  },
};
