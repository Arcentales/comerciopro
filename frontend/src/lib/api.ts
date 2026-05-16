const API_URL = import.meta.env.PUBLIC_API_URL ?? "http://localhost:3001";

export interface Product {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  minStock: number;
}

export interface Sale {
  id: number;
  date: string;
  total: number;
  tax: number;
  items: SaleItem[];
}

export interface SaleItem {
  id: number;
  productId: number;
  quantity: number;
  price: number;
  product?: Product;
}

export interface DashboardStats {
  totalSalesToday: number;
  transactionsToday: number;
  lowStockCount: number;
  totalProducts: number;
  inventoryValue: number;
  lowStockAlerts: Product[];
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = localStorage.getItem("token");
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init.headers ?? {}),
    },
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Request failed");
  }

  return response.json() as T;
}

export const api = {
  // Auth
  login: (email: string, password: string) => request<any>("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }),
  register: (data: any) => request<any>("/api/auth/register", { method: "POST", body: JSON.stringify(data) }),

  // Dashboard
  getStats: () => request<DashboardStats>("/api/dashboard/stats"),

  // Products
  getProducts: () => request<Product[]>("/api/products"),
  createProduct: (data: any) => request<Product>("/api/products", { method: "POST", body: JSON.stringify(data) }),
  updateProduct: (id: number, data: any) => request<Product>(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(data) }),
  deleteProduct: (id: number) => request<any>(`/api/products/${id}`, { method: "DELETE" }),

  // Sales
  getSales: () => request<Sale[]>("/api/sales"),
  createSale: (data: any) => request<Sale>("/api/sales", { method: "POST", body: JSON.stringify(data) }),
};
