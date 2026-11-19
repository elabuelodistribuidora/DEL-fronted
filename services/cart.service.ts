import { api } from '@/utils/api'

export type ServerCartItem = {
  id: string
  productId: string
  quantity: number
  unitPrice: number
  lineTotal: number
  variantName?: string | null
  variantImage?: string | null
  variantImageUrl?: string | null
  product: {
    id: string
    name: string
    slug: string
    sku?: string | null
    image?: string | null
    imageUrl?: string | null
    inStock: boolean
  }
}

/** Item a enviar al servidor al reemplazar el carrito (incluye modelo elegido). */
export type CartLineInput = {
  productId: string
  quantity: number
  variantName?: string
  variantImage?: string | null
}

export type ServerCart = {
  items: ServerCartItem[]
  subtotal: number
  itemCount: number
}

export const cartService = {
  get: () => api.get<ServerCart>('/cart'),

  addItem: (item: CartLineInput) =>
    api.post<ServerCart>('/cart/items', {
      productId: item.productId,
      quantity: item.quantity,
      variantName: item.variantName,
      variantImage: item.variantImage,
    }),

  updateItem: (itemId: string, quantity: number) =>
    api.patch<ServerCart>(`/cart/items/${itemId}`, { quantity }),

  removeItem: (itemId: string) =>
    api.delete<ServerCart>(`/cart/items/${itemId}`),

  clear: () => api.delete<ServerCart>('/cart'),

  /**
   * Reemplaza el carrito del servidor con el carrito local, en UNA sola
   * solicitud, antes del checkout. Los productos que ya no existen (por
   * ejemplo, discontinuados en un reimport) no abortan la operación: vuelven
   * en `unavailable` para que el carrito local los saque y el cliente confirme
   * el resto sin trabarse. Es idempotente: se puede reintentar sin riesgo.
   */
  replace: (items: CartLineInput[]) =>
    api.put<{ cart: ServerCart; unavailable: string[] }>('/cart', {
      items: items.map((it) => ({
        productId: it.productId,
        quantity: it.quantity,
        variantName: it.variantName,
        variantImage: it.variantImage ?? undefined,
      })),
    }),
}
