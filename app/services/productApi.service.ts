import { getSession } from 'next-auth/react';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

interface GetProductsParams {
  page?: number;
  limit?: number;
  search?: string;
  platform?: 'shopify' | 'woocommerce';
  status?: string;
  catalogId?: string;
}

class ProductApiService {
  private async getAuthToken(): Promise<string | null> {
    if (typeof window === 'undefined') return null;

    const session = await getSession();
    if (session?.accessToken) {
      return session.accessToken as string;
    }

    const localToken = localStorage.getItem('token');
    return localToken;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const token = await this.getAuthToken();

    const response = await fetch(`${BACKEND_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'x-token': token || '',
        ...options.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || `HTTP ${response.status}`);
    }

    return response.json();
  }

  async getProducts(params: GetProductsParams = {}): Promise<any> {
    const query = new URLSearchParams();

    if (params.page) query.append('page', String(params.page));
    if (params.limit) query.append('limit', String(params.limit));
    if (params.search) query.append('search', params.search);
    if (params.platform) query.append('platform', params.platform);
    if (params.status) query.append('status', params.status);
    if (params.catalogId) query.append('catalogId', params.catalogId);

    const queryString = query.toString();
    const endpoint = queryString ? `/api/products?${queryString}` : '/api/products';
    return this.request(endpoint);
  }

  async getProductById(id: string): Promise<any> {
    return this.request(`/api/products/${id}`);
  }
}

export const productApiService = new ProductApiService();
