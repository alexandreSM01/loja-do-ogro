import type { CatalogPayload, Product } from '@/types/store';

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) },
    ...init,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Erro na requisição (${res.status})`);
  }
  return res.json() as Promise<T>;
}

export const catalogApi = {
  getCatalog: () => request<CatalogPayload>('/api/catalog'),

  createProduct: (payload: Omit<Product, 'id' | 'icon'>) =>
    request<Product>('/api/products', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  updateProduct: (id: number, payload: Omit<Product, 'id' | 'icon'>) =>
    request<Product>(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),

  deleteProduct: (id: number) =>
    request<{ deleted: boolean }>(`/api/products/${id}`, {
      method: 'DELETE',
    }),

  resetCatalog: () =>
    request<CatalogPayload>('/api/products/reset', {
      method: 'POST',
    }),

  updateWhatsapp: (whatsapp: string) =>
    request<{ whatsapp: string }>('/api/settings/whatsapp', {
      method: 'PUT',
      body: JSON.stringify({ whatsapp }),
    }),

  importCatalog: (payload: { products: Product[]; whatsapp?: string }) =>
    request<CatalogPayload>('/api/catalog/import', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
};
