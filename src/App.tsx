import { useState } from 'react'
import { useStore, Product, CartItem } from './store'
import { ShoppingCart, Home, Package, Star, X, Menu, ChevronDown } from 'lucide-react'

export default function App() {
  const { products, cart, orders, addToCart, removeFromCart, updateCartQuantity, placeOrder } = useStore()
  const [view, setView] = useState<'products' | 'cart' | 'orders'>('products')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [customerName, setCustomerName] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [sortBy, setSortBy] = useState<'price-low' | 'price-high' | 'name'>('name')

  const categories = ['All', ...new Set(products.map(p => p.category))]
  
  const filteredProducts = products
    .filter(p => selectedCategory === 'All' || p.category === selectedCategory)
    .filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price
      if (sortBy === 'price-high') return b.price - a.price
      return a.name.localeCompare(b.name)
    })

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handlePlaceOrder = () => {
    if (!customerName.trim()) {
      alert('Please enter your name')
      return
    }
    if (cart.length === 0) {
      alert('Your cart is empty')
      return
    }
    placeOrder(customerName, cart)
    setCustomerName('')
    setView('orders')
    alert('Order placed successfully!')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 text-2xl font-bold text-blue-600">
            <Package size={28} /> LocalStore
          </div>
          <nav className="hidden md:flex gap-6 flex-1 justify-center text-gray-700">
            <button onClick={() => setView('products')} className={`font-medium ${view === 'products' ? 'text-blue-600 border-b-2 border-blue-600' : 'hover:text-blue-600'}`}>
              <Home className="inline mr-1" size={18} /> Shop
            </button>
            <button onClick={() => setView('cart')} className={`font-medium ${view === 'cart' ? 'text-blue-600 border-b-2 border-blue-600' : 'hover:text-blue-600'}`}>
              <ShoppingCart className="inline mr-1" size={18} /> Cart ({cart.length})
            </button>
            <button onClick={() => setView('orders')} className={`font-medium ${view === 'orders' ? 'text-blue-600 border-b-2 border-blue-600' : 'hover:text-blue-600'}`}>
              <Package className="inline mr-1" size={18} /> Orders
            </button>
          </nav>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="md:hidden">
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      {sidebarOpen && (
        <div className="md:hidden bg-white border-b p-4 flex flex-col gap-2">
          <button onClick={() => { setView('products'); setSidebarOpen(false) }} className="text-left p-2 hover:bg-gray-100 rounded">Shop</button>
          <button onClick={() => { setView('cart'); setSidebarOpen(false) }} className="text-left p-2 hover:bg-gray-100 rounded">Cart ({cart.length})</button>
          <button onClick={() => { setView('orders'); setSidebarOpen(false) }} className="text-left p-2 hover:bg-gray-100 rounded">Orders</button>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Products View */}
        {view === 'products' && (
          <div>
            {/* Filters and Search */}
            <div className="mb-8 space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value as any)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="name">Sort by Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Categories */}
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full font-medium transition ${
                      selectedCategory === cat
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <div key={product.id} className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">
                  <div className="h-48 overflow-hidden bg-gray-200">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover hover:scale-105 transition" />
                  </div>
                  <div className="p-4">
                    <p className="text-xs text-gray-500 uppercase">{product.category}</p>
                    <h3 className="font-bold text-lg text-gray-800 mt-1">{product.name}</h3>
                    <p className="text-sm text-gray-600 mt-2">{product.description}</p>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-2xl font-bold text-blue-600">${product.price.toFixed(2)}</span>
                      <button
                        onClick={() => addToCart(product)}
                        disabled={product.stock === 0}
                        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
                      >
                        {product.stock === 0 ? 'Out' : 'Add'}
                      </button>
                    </div>
                    {product.stock < 10 && product.stock > 0 && (
                      <p className="text-xs text-orange-600 mt-2">Only {product.stock} left!</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">No products found</p>
              </div>
            )}
          </div>
        )}

        {/* Cart View */}
        {view === 'cart' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Shopping Cart</h2>
              {cart.length === 0 ? (
                <div className="bg-white rounded-lg p-8 text-center">
                  <ShoppingCart size={48} className="mx-auto text-gray-400 mb-4" />
                  <p className="text-gray-500 text-lg">Your cart is empty</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map(item => (
                    <div key={item.id} className="bg-white rounded-lg p-4 flex gap-4">
                      <img src={item.image} alt={item.name} className="w-24 h-24 object-cover rounded" />
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-800">{item.name}</h3>
                        <p className="text-blue-600 font-semibold">${item.price.toFixed(2)}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <button onClick={() => updateCartQuantity(item.id, item.quantity - 1)} className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300">-</button>
                          <span className="px-3 font-medium">{item.quantity}</span>
                          <button onClick={() => updateCartQuantity(item.id, item.quantity + 1)} className="px-2 py-1 bg-gray-200 rounded hover:bg-gray-300">+</button>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-800">${(item.price * item.quantity).toFixed(2)}</p>
                        <button onClick={() => removeFromCart(item.id)} className="text-red-600 hover:text-red-800 mt-2">
                          <X size={20} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Cart Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 sticky top-24">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Order Summary</h3>
                <div className="space-y-2 mb-4 pb-4 border-b">
                  <div className="flex justify-between"><span>Subtotal:</span><span>${cartTotal.toFixed(2)}</span></div>
                  <div className="flex justify-between"><span>Shipping:</span><span>FREE</span></div>
                  <div className="flex justify-between"><span>Tax:</span><span>${(cartTotal * 0.1).toFixed(2)}</span></div>
                </div>
                <div className="flex justify-between font-bold text-lg mb-6">
                  <span>Total:</span>
                  <span>${(cartTotal * 1.1).toFixed(2)}</span>
                </div>

                {cart.length > 0 && (
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Your name"
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <button
                      onClick={handlePlaceOrder}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition font-bold"
                    >
                      Place Order
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Orders View */}
        {view === 'orders' && (
          <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Orders</h2>
            {orders.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center">
                <Package size={48} className="mx-auto text-gray-400 mb-4" />
                <p className="text-gray-500 text-lg">No orders yet</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map(order => (
                  <div key={order.id} className="bg-white rounded-lg p-6 border-l-4 border-blue-600">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="font-bold text-gray-800">Order #{order.id.toUpperCase()}</p>
                        <p className="text-sm text-gray-500">{order.date}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full font-medium text-sm ${
                        order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {order.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-700 mb-4"><strong>Customer:</strong> {order.customer}</p>
                    <div className="space-y-2 mb-4">
                      {order.items.map(item => (
                        <div key={item.id} className="flex justify-between text-gray-700">
                          <span>{item.name} x {item.quantity}</span>
                          <span>${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t pt-4 flex justify-between font-bold text-lg">
                      <span>Total:</span>
                      <span className="text-blue-600">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}