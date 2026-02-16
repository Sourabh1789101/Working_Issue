const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function fetchApi<T>(path: string, options?: RequestInit): Promise<{ data?: T; error?: string }> {
  try {
    const token = sessionStorage.getItem('b2b_token');
    const res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    });

    // Handle token expiration / unauthorized
    if (res.status === 401) {
      sessionStorage.removeItem('b2b_user');
      sessionStorage.removeItem('b2b_token');
      window.location.href = '/login';
      return { error: 'Session expired. Please login again.' };
    }

    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { error: json.error || res.statusText || 'Request failed' };
    return { data: json as T };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Network error' };
  }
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

export interface ProductRes {
  _id: string;
  name: string;
  sku?: string;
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

export interface OrderItemReq {
  productId: string;
  name: string;
  sku: string;
  qty: number;
  price: number;
}

export interface OrderReq {
  customer: string;
  email: string;
  items: OrderItemReq[];
  total: number;
  shippingAddress?: {
    company?: string;
    contactPerson?: string;
    address?: string;
    city?: string;
    zipCode?: string;
  };
  paymentMethod?: string;
}

export interface OrderRes {
  _id: string;
  customer: string;
  email: string;
  items: OrderItemReq[];
  total: number;
  status: string;
  createdAt: string;
}

export async function getCategories() {
  const res = await fetchApi<{ data: CategoryRes[]; count: number }>('/api/categories');
  return res;
}

export async function getProducts() {
  const res = await fetchApi<{ data: ProductRes[]; count: number }>('/api/products');
  return res;
}

export async function getProductsByCategory(categoryId: string) {
  const res = await fetchApi<{ data: ProductRes[]; count: number }>(
    `/api/products/category/${encodeURIComponent(categoryId)}`
  );
  return res;
}

export async function createOrder(orderData: OrderReq) {
  const res = await fetchApi<OrderRes>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
  return res;
}
