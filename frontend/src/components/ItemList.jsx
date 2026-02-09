import { useState, useEffect } from 'react'
import axios from 'axios'
import { ShoppingCart, History, LogOut, CheckCircle } from 'lucide-react'

const ItemList = ({ onLogout }) => {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    try {
      const response = await axios.get('/items')
      setItems(response.data)
    } catch (error) {
      console.error('Error fetching items:', error)
      window.alert('Failed to load items')
    } finally {
      setLoading(false)
    }
  }

  const showToastMessage = (message) => {
    setToastMessage(message)
    setShowToast(true)
    setTimeout(() => {
      setShowToast(false)
    }, 3000)
  }

  const handleAddToCart = async (itemId) => {
    try {
      await axios.post('/carts', { itemId })
      showToastMessage('Item added to cart!')
    } catch (error) {
      console.error('Error adding to cart:', error)
      window.alert(error.response?.data?.error || 'Failed to add item to cart')
    }
  }

  const handleViewCart = async () => {
    try {
      const response = await axios.get('/carts')
      const cartItems = response.data.items || []
      const cartId = response.data._id || 'No cart ID'
      
      if (cartItems.length === 0) {
        window.alert('Your cart is empty')
        return
      }

      const cartInfo = cartItems.map((cartItem, index) => {
        const itemId = cartItem.item?._id || cartItem.item || 'N/A'
        return `Item ${index + 1}: cart_id=${cartId}, item_id=${itemId}`
      }).join('\n')

      window.alert(`Cart Items:\nCart ID: ${cartId}\n\n${cartInfo}`)
    } catch (error) {
      console.error('Error fetching cart:', error)
      window.alert('Failed to load cart')
    }
  }

  const handleViewOrderHistory = async () => {
    try {
      const response = await axios.get('/orders')
      const orders = response.data || []
      
      if (orders.length === 0) {
        window.alert('No orders found')
        return
      }

      const orderIds = orders.map(order => order._id).join('\n')
      window.alert(`Order History:\n\n${orderIds}`)
    } catch (error) {
      console.error('Error fetching orders:', error)
      window.alert('Failed to load order history')
    }
  }

  const handleCheckout = async () => {
    try {
      await axios.post('/orders')
      showToastMessage('Order successful!')
      // Optionally refresh items
      fetchItems()
    } catch (error) {
      console.error('Error creating order:', error)
      window.alert(error.response?.data?.error || 'Failed to place order')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Loading items...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-800">Shopping Portal</h1>
            <div className="flex items-center gap-4">
              <button
                onClick={handleCheckout}
                className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                <CheckCircle size={20} />
                Checkout
              </button>
              <button
                onClick={handleViewCart}
                className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-medium"
              >
                <ShoppingCart size={20} />
                Cart
              </button>
              <button
                onClick={handleViewOrderHistory}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors font-medium"
              >
                <History size={20} />
                Order History
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-fade-in">
          {toastMessage}
        </div>
      )}

      {/* Items Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">All Items</h2>
        
        {items.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No items available</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => handleAddToCart(item._id)}
              >
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">
                    {item.name}
                  </h3>
                  {item.description && (
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-indigo-600">
                      ₹{item.price?.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) || '0.00'}
                    </span>
                    <button
                      className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium"
                      onClick={(e) => {
                        e.stopPropagation()
                        handleAddToCart(item._id)
                      }}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default ItemList
