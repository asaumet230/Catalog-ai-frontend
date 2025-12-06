import { getSession } from 'next-auth/react';

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

export interface GenerateCatalogResponse {
  ok: boolean;
  message: string;
  jobId: string;
  platform: string;
}

export interface JobStatus {
  ok: boolean;
  job: {
    id: string;
    status: 'queued' | 'processing' | 'completed' | 'failed';
    progress: number;
    totalProducts: number;
    processedProducts: number;
    result?: {
      catalogId: string;
    };
    error?: string;
    createdAt: string;
    completedAt?: string;
  };
}

class CatalogApiService {
  private async getAuthToken(): Promise<string | null> {
    if (typeof window === 'undefined') return null;

    // First try to get token from NextAuth session
    const session = await getSession();

    if (session?.accessToken) {
      return session.accessToken as string;
    }

    // Fallback to localStorage for backwards compatibility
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

  async generateWooCommerceCatalog(products: any[]): Promise<GenerateCatalogResponse> {
    return this.request<GenerateCatalogResponse>('/api/catalogs/generate/woocommerce', {
      method: 'POST',
      body: JSON.stringify({ products }),
    });
  }

  async generateShopifyCatalog(products: any[]): Promise<GenerateCatalogResponse> {
    return this.request<GenerateCatalogResponse>('/api/catalogs/generate/shopify', {
      method: 'POST',
      body: JSON.stringify({ products }),
    });
  }

  async getJobStatus(jobId: string): Promise<JobStatus> {
    return this.request<JobStatus>(`/api/catalogs/jobs/${jobId}/status`);
  }

  async getCatalog(catalogId: string): Promise<any> {
    return this.request(`/api/catalogs/${catalogId}`);
  }

  async getAllCatalogs(page: number = 1, limit: number = 10): Promise<any> {
    return this.request(`/api/catalogs?page=${page}&limit=${limit}`);
  }

  async deleteCatalog(catalogId: string): Promise<any> {
    return this.request(`/api/catalogs/${catalogId}`, {
      method: 'DELETE',
    });
  }
}

export const catalogApiService = new CatalogApiService();
