const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

async function request<T>(path: string, options?: RequestInit): Promise<{ data?: T; error?: string }> {
  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { 'Content-Type': 'application/json', ...options?.headers },
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { error: (json as { error?: string }).error || res.statusText || 'Request failed' };
    return { data: json as T };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Network error' };
  }
}

export interface ProductRes {
  _id: string;
  name: string;
  code?: string;
  category: string;
  price: number;
  priceMin?: number;
  priceMax?: number;
  imageUrl?: string;
  description?: string;
  materials?: string[];
  sizes?: { name: string; dimensions: string }[];
}

export interface CategoryRes {
  _id: string;
  name: string;
  slug: string;
  imageUrl?: string;
  order?: number;
  icon?: string;
  color?: string;
}

export interface OrderItemRes {
  productId?: string;
  name?: string;
  sku?: string;
  qty: number;
  price: number;
}

export interface OrderRes {
  _id: string;
  customer: string;
  email: string;
  items: OrderItemRes[];
  total: number;
  status: string;
  createdAt: string;
}

export const api = {
  getProducts: () => request<{ data: ProductRes[]; count: number }>('/api/products'),
  getProduct: (id: string) => request<ProductRes>(`/api/products/${id}`).then((r) => r.data ? { data: r.data } : r),
  createProduct: (body: Record<string, unknown>) => request<ProductRes>('/api/products', { method: 'POST', body: JSON.stringify(body) }),
  updateProduct: (id: string, body: Record<string, unknown>) => request<ProductRes>(`/api/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteProduct: (id: string) => request<{ message: string }>(`/api/products/${id}`, { method: 'DELETE' }),

  getCategories: () => request<{ data: CategoryRes[]; count: number }>('/api/categories'),
  createCategory: (body: Record<string, unknown>) => request<CategoryRes>('/api/categories', { method: 'POST', body: JSON.stringify(body) }),
  updateCategory: (id: string, body: Record<string, unknown>) => request<CategoryRes>(`/api/categories/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteCategory: (id: string) => request<{ message: string }>(`/api/categories/${id}`, { method: 'DELETE' }),

  getOrders: () => request<{ data: OrderRes[]; count: number }>('/api/orders'),
  getOrder: (id: string) => request<OrderRes>(`/api/orders/${id}`),
};
