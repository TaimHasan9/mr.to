import { Link } from 'react-router-dom'

const Cart = ({ cart, updateCartItemQuantity, removeFromCart }) => {
  const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + shipping

  if (cart.length === 0) {
    return (
      <div className="py-20 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="mb-8 text-3xl font-bold">Your Cart</h2>
          <div className="py-12 text-center">
            <div className="mb-4 text-4xl text-gray-300">🛒</div>
            <p className="text-gray-500">Your cart is empty</p>
            <Link to="/shop" className="inline-block px-6 py-2 mt-4 text-white bg-black rounded-full hover:bg-gray-800 btn-hover">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="mb-8 text-3xl font-bold">Your Cart</h2>
        
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="md:w-2/3">
            <div className="p-6 rounded-lg bg-gray-50">
              {cart.map(item => (
                <div key={item.id} className="flex items-center py-4 border-b">
                  <div className="w-20 h-20 mr-4 overflow-hidden rounded">
                    <img src={item.image} alt={item.name} className="object-contain w-full h-full" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-medium">{item.name}</h4>
                    <p className="text-gray-600">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center">
                    <button 
                      className="px-2 py-1 bg-gray-200 rounded" 
                      onClick={() => updateCartItemQuantity(item.id, -1)}
                    >
                      -
                    </button>
                    <span className="mx-2">{item.quantity}</span>
                    <button 
                      className="px-2 py-1 bg-gray-200 rounded" 
                      onClick={() => updateCartItemQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                  <div className="ml-6 font-medium">${(item.price * item.quantity).toFixed(2)}</div>
                  <button 
                    className="ml-4 text-gray-500 hover:text-black" 
                    onClick={() => removeFromCart(item.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
          
          <div className="md:w-1/3">
            <div className="sticky p-6 rounded-lg bg-gray-50 top-24">
              <h3 className="mb-4 font-bold">Order Summary</h3>
              <div className="mb-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="font-bold">Total</span>
                  <span className="font-bold">${total.toFixed(2)}</span>
                </div>
              </div>
              
              <Link 
                to="/checkout" 
                className="block w-full px-6 py-3 mb-3 text-center text-white bg-black rounded-full hover:bg-gray-800 btn-hover"
              >
                Checkout
              </Link>
              <Link 
                to="/shop" 
                className="block w-full px-6 py-3 text-center border border-black rounded-full btn-hover"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart