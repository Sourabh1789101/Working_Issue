const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export async function api<T>(
  path: string,
  options?: RequestInit
): Promise<{ data?: T; error?: string }> {
  const url = `${API_BASE}${path}`;
  
  // Get token from sessionStorage for authenticated requests
  const token = sessionStorage.getItem('b2b_token');
  
  try {
    const res = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        // Add Authorization header if token exists
        ...(token ? { 'Authorization': `Bearer ${token}` } : {}),
        ...options?.headers,
      },
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { error: json.error || res.statusText || 'Request failed' };
    }
    return { data: json as T };
  } catch (e) {
    return { error: e instanceof Error ? e.message : 'Network error' };
  }
}

// Backend response type for login - matches actual backend response
export interface LoginResponse {
  user: {
    _id: string;
    loginId: string;
    role: string;
    companyName?: string;
  };
  token: string;
}

export async function loginApi(loginId: string, password: string) {
  const res = await api<LoginResponse>(
    '/api/auth/login',
    {
      method: 'POST',
      body: JSON.stringify({ loginId, password }),
    }
  );
  return res;
}

// Product interfaces
export interface Product {
  _id: string;
  name: string;
  sku: string;
  price: number;
  description: string;
  category: string;
}

export interface ProductsResponse {
  data: Product[];
  count: number;
}

// Order interfaces
export interface OrderItem {
  productId: string;
  name: string;
  sku: string;
  qty: number;
  price: number;
}

export interface Order {
  _id: string;
  customer: string;
  email: string;
  items: OrderItem[];
  total: number;
  status: string;
  createdAt: string;
}

export interface OrdersResponse {
  data: Order[];
  count: number;
}

// Product APIs
export async function getProductsApi() {
  return await api<ProductsResponse>('/api/products');
}

// Order APIs
export async function createOrderApi(orderData: {
  customer: string;
  email: string;
  items: OrderItem[];
  total: number;
}) {
  return await api<Order>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  });
}

export async function getOrdersApi() {
  return await api<OrdersResponse>('/api/orders');
}
