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

  async generateWooCommerceCatalog(
    products: any[],
    catalogName: string
  ): Promise<GenerateCatalogResponse> {
    return this.request<GenerateCatalogResponse>('/api/catalogs/generate/woocommerce', {
      method: 'POST',
      body: JSON.stringify({ products, name: catalogName }),
    });
  }

  async generateShopifyCatalog(
    products: any[],
    catalogName: string
  ): Promise<GenerateCatalogResponse> {
    return this.request<GenerateCatalogResponse>('/api/catalogs/generate/shopify', {
      method: 'POST',
      body: JSON.stringify({ products, name: catalogName }),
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

  async getDashboardMetrics(): Promise<any> {
    try {
      return await this.request('/api/dashboard/metrics');
    } catch (error) {
      console.warn('Failed to fetch metrics, using fallback', error);
      return {
        ok: true,
        metrics: {
          totalCatalogs: 0,
          catalogsThisMonth: 0,
          totalProducts: 0,
          productsThisMonth: 0,
          activeJobs: 0,
          completedJobs: 0,
          successRate: 0,
          successRateChange: 0,
          apiCreditsUsed: 0,
          apiCreditsRemaining: 0,
        }
      };
    }
  }

  async getProductsPerDay(days: number = 30): Promise<any> {
    try {
      return await this.request(`/api/analytics/products-per-day?days=${days}`);
    } catch (error) {
      console.warn('Failed to fetch products per day, using fallback', error);
      return { ok: true, data: [] };
    }
  }

  async getPlatformDistribution(): Promise<any> {
    try {
      return await this.request('/api/analytics/platform-distribution');
    } catch (error) {
      console.warn('Failed to fetch platform distribution, using fallback', error);
      return { ok: true, data: [] };
    }
  }

  async getSuccessRateTrend(weeks: number = 6): Promise<any> {
    try {
      return await this.request(`/api/analytics/success-rate-trend?weeks=${weeks}`);
    } catch (error) {
      console.warn('Failed to fetch success rate trend, using fallback', error);
      return { ok: true, data: [] };
    }
  }

  async getCatalogsPerMonth(months: number = 6): Promise<any> {
    try {
      return await this.request(`/api/analytics/catalogs-per-month?months=${months}`);
    } catch (error) {
      console.warn('Failed to fetch catalogs per month, using fallback', error);
      return { ok: true, data: [] };
    }
  }

  async getAllAnalytics(): Promise<any> {
    try {
      return await this.request('/api/analytics/all');
    } catch (error) {
      console.warn('Failed to fetch all analytics, using fallback', error);
      return {
        ok: true,
        analytics: {
          productsPerDay: [],
          platformDistribution: [],
          successRateTrend: [],
          catalogsPerMonth: []
        }
      };
    }
  }

  async getKeyInsights(): Promise<any> {
    try {
      return await this.request('/api/analytics/insights');
    } catch (error) {
      console.warn('Failed to fetch key insights, using fallback', error);
      return {
        ok: true,
        insights: {
          mostActivePlatform: { platform: 'N/A', percentage: 0, count: 0 },
          peakProcessingDay: { date: 'N/A', products: 0 },
          bestSuccessWeek: { week: 'N/A', successRate: 0 }
        }
      };
    }
  }
}

export const catalogApiService = new CatalogApiService();
