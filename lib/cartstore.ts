export type CartItem = {
  priceId: string
  name: string
  image: string
  quantity: number
  stock: number
  price: number
}

const EMPTY_CART: CartItem[] = []

let cachedItems: CartItem[] = []
let cachedRaw: string | null = null
let listeners: Array<() => void> = []

function getItems(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_CART;
  const raw = localStorage.getItem("cart");
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedItems = raw ? JSON.parse(raw) : [];
  }
  return cachedItems;
}

function setItems(items: CartItem[]) {
  localStorage.setItem("cart", JSON.stringify(items))
  listeners.forEach((l) => l())
}

export const cartStore = {
  subscribe(listener: () => void) {
    listeners.push(listener)
    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  },
  getSnapshot: getItems,
  getServerSnapshot: () => EMPTY_CART,
  addItem(priceId: string, name: string, image: string, price: number, stock: number) {
    const items = getItems()
    const existing = items.find((i) => i.priceId === priceId)
    if (existing) {
      setItems(items.map((i) => i.priceId === priceId ? { ...i, quantity: i.quantity + 1 } : i))
    } else {
      setItems([...items, { priceId, name, image, price, stock, quantity: 1 }]);
    }
  },
  removeItem(priceId: string) {
    const items = getItems()
      .map((i) => i.priceId === priceId ? { ...i, quantity: i.quantity - 1 } : i)
      .filter((i) => i.quantity > 0)
    setItems(items)
  },
}
