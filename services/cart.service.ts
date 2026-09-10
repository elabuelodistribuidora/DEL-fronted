import { api, ApiError } from '@/utils/api'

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
   * Reemplaza el carrito del servidor (vacía + agrega) antes del checkout.
   * Si algún producto ya no existe (por ejemplo, fue discontinuado), no aborta
   * toda la operación: lo salta y lo informa en `unavailable`, para que el
   * carrito local pueda sacarlo y el cliente confirme el resto sin trabarse.
   */
  replace: async (
    items: CartLineInput[],
  ): Promise<{ cart: ServerCart; unavailable: string[] }> => {
    await cartService.clear()
    let cart: ServerCart = { items: [], subtotal: 0, itemCount: 0 }
    const unavailable: string[] = []
    for (const it of items) {
      try {
        cart = await cartService.addItem(it)
      } catch (err) {
        if (err instanceof ApiError && err.status === 404) {
          unavailable.push(it.productId)
          continue
        }
        throw err
      }
    }
    return { cart, unavailable }
  },
}
