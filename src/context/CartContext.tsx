import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { products as catalog } from '../data/products'
import type { Product } from '../data/products'

export type CartLine = {
  product: Product
  quantity: number
}

type CartContextValue = {
  lines: CartLine[]
  addItem: (product: Product, quantity?: number) => void
  removeItem: (productId: string) => void
  setQuantity: (productId: string, quantity: number) => void
  itemCount: number
  subtotal: number
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'olevya-cart-v1'

function loadLines(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as { productId: string; quantity: number }[]
    return parsed
      .map((row) => {
        const product = catalog.find((p) => p.id === row.productId)
        if (!product) return null
        return { product, quantity: row.quantity }
      })
      .filter(Boolean) as CartLine[]
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])

  useEffect(() => {
    setLines(loadLines())
  }, [])

  useEffect(() => {
    const payload = lines.map((l) => ({
      productId: l.product.id,
      quantity: l.quantity,
    }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [lines])

  const addItem = useCallback((product: Product, quantity = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.product.id === product.id)
      if (i >= 0) {
        const next = [...prev]
        next[i] = {
          ...next[i],
          quantity: next[i].quantity + quantity,
        }
        return next
      }
      return [...prev, { product, quantity }]
    })
  }, [])

  const removeItem = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.product.id !== productId))
  }, [])

  const setQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) {
      setLines((prev) => prev.filter((l) => l.product.id !== productId))
      return
    }
    setLines((prev) =>
      prev.map((l) =>
        l.product.id === productId ? { ...l, quantity } : l,
      ),
    )
  }, [])

  const itemCount = useMemo(
    () => lines.reduce((n, l) => n + l.quantity, 0),
    [lines],
  )

  const subtotal = useMemo(
    () => lines.reduce((n, l) => n + l.product.price * l.quantity, 0),
    [lines],
  )

  const value = useMemo(
    () => ({
      lines,
      addItem,
      removeItem,
      setQuantity,
      itemCount,
      subtotal,
    }),
    [lines, addItem, removeItem, setQuantity, itemCount, subtotal],
  )

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
