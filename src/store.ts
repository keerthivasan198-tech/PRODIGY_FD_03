import { create } from 'zustand'

export interface Product {
  id: string
  name: string
  price: number
  category: string
  description: string
  image: string
  stock: number
}

export interface CartItem {
  id: string
  name: string
  price: number
  quantity: number
  image: string
}

export interface Order {
  id: string
  items: CartItem[]
  total: number
  status: 'pending' | 'shipped' | 'delivered'
  date: string
  customer: string
}

interface Store {
  products: Product[]
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (id: string) => void
  updateCartQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  orders: Order[]
  placeOrder: (customer: string, items: CartItem[]) => void
  reviews: { productId: string; customer: string; rating: number; comment: string }[]
  addReview: (productId: string, customer: string, rating: number, comment: string) => void
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Organic Coffee Beans',
    price: 12.99,
    category: 'Beverages',
    description: 'Premium fresh roasted coffee beans',
    image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b3f4?w=300&h=300&fit=crop',
    stock: 50
  },
  {
    id: '2',
    name: 'Whole Wheat Bread',
    price: 5.99,
    category: 'Bakery',
    description: 'Fresh baked whole wheat bread',
    image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&h=300&fit=crop',
    stock: 30
  },
  {
    id: '3',
    name: 'Fresh Milk',
    price: 4.49,
    category: 'Dairy',
    description: 'Cold fresh milk from local farms',
    image: 'https://images.unsplash.com/photo-1608270861620-7c80a5a13db1?w=300&h=300&fit=crop',
    stock: 40
  },
  {
    id: '4',
    name: 'Organic Vegetables Box',
    price: 15.99,
    category: 'Produce',
    description: 'Assorted fresh organic vegetables',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=300&h=300&fit=crop',
    stock: 25
  },
  {
    id: '5',
    name: 'Local Honey',
    price: 9.99,
    category: 'Specialty',
    description: 'Pure raw honey from local beekeepers',
    image: 'https://images.unsplash.com/photo-1587049633312-d628ae42a09a?w=300&h=300&fit=crop',
    stock: 35
  },
  {
    id: '6',
    name: 'Artisan Cheese',
    price: 14.99,
    category: 'Dairy',
    description: 'Hand-crafted artisan cheese selection',
    image: 'https://images.unsplash.com/photo-1452875805773-be10d16fafb7?w=300&h=300&fit=crop',
    stock: 20
  },
  {
    id: '7',
    name: 'Free Range Eggs',
    price: 6.99,
    category: 'Dairy',
    description: 'Dozen fresh free range eggs',
    image: 'https://images.unsplash.com/photo-1582722872981-82b90b996742?w=300&h=300&fit=crop',
    stock: 45
  },
  {
    id: '8',
    name: 'Fresh Berries',
    price: 8.99,
    category: 'Produce',
    description: 'Mixed fresh berries from local farms',
    image: 'https://images.unsplash.com/photo-1590779033100-9f60a05a2d20?w=300&h=300&fit=crop',
    stock: 28
  }
]

export const useStore = create<Store>((set) => ({
  products: MOCK_PRODUCTS,
  cart: [],
  orders: [],
  reviews: [],
  
  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find(item => item.id === product.id)
    if (existingItem) {
      return {
        cart: state.cart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      }
    }
    return {
      cart: [...state.cart, {
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1,
        image: product.image
      }]
    }
  }),
  
  removeFromCart: (id) => set((state) => ({
    cart: state.cart.filter(item => item.id !== id)
  })),
  
  updateCartQuantity: (id, quantity) => set((state) => ({
    cart: quantity <= 0 
      ? state.cart.filter(item => item.id !== id)
      : state.cart.map(item =>
          item.id === id ? { ...item, quantity } : item
        )
  })),
  
  clearCart: () => set({ cart: [] }),
  
  placeOrder: (customer, items) => set((state) => ({
    orders: [...state.orders, {
      id: Math.random().toString(36).substr(2, 9),
      items,
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      status: 'pending',
      date: new Date().toLocaleDateString(),
      customer
    }],
    cart: []
  })),
  
  addReview: (productId, customer, rating, comment) => set((state) => ({
    reviews: [...state.reviews, { productId, customer, rating, comment }]
  }))
}))