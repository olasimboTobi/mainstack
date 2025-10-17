import { User, Wallet, Transaction } from '../types/api';

const API_BASE_URL = 'https://fe-task-api.mainstack.io';

export const apiService = {
  async getUser(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/user`);
    if (!response.ok) {
      throw new Error('Failed to fetch user data');
    }
    return response.json();
  },

  async getWallet(): Promise<Wallet> {
    const response = await fetch(`${API_BASE_URL}/wallet`);
    if (!response.ok) {
      throw new Error('Failed to fetch wallet data');
    }
    return response.json();
  },

  async getTransactions(): Promise<Transaction[]> {
    const response = await fetch(`${API_BASE_URL}/transactions`);
    if (!response.ok) {
      throw new Error('Failed to fetch transactions');
    }
    return response.json();
  },
};
