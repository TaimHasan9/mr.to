import { useState } from 'react'
import { Link } from 'react-router-dom'

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState('credit-card')

  return (
    <div className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="mb-8 text-3xl font-bold">Checkout</h2>
        
        <div className="flex flex-col gap-8 md:flex-row">
          <div className="md:w-2/3">
            <div className="p-6 mb-6 rounded-lg bg-gray-50">
              <h3 className="mb-4 font-bold">Shipping Information</h3>
              <form className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div>
                    <label className="block mb-1 text-gray-700">First Name</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-700">Last Name</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                </div>
                <div>
                  <label className="block mb-1 text-gray-700">Address</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div>
                  <label className="block mb-1 text-gray-700">Apartment, suite, etc. (optional)</label>
                  <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  <div>
                    <label className="block mb-1 text-gray-700">City</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-700">Postal Code</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-700">Country</label>
                    <select className="w-full px-4 py-2 border rounded-lg">
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Canada</option>
                      <option>Germany</option>
                      <option>Sweden</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block mb-1 text-gray-700">Phone</label>
                  <input type="tel" className="w-full px-4 py-2 border rounded-lg" />
                </div>
              </form>
            </div>
            
            <div className="p-6 rounded-lg bg-gray-50">
              <h3 className="mb-4 font-bold">Payment Method</h3>
              <div className="space-y-4">
                <div className="flex items-center p-4 border rounded-lg">
                  <input 
                    type="radio" 
                    name="payment" 
                    id="credit-card" 
                    className="mr-3" 
                    checked={paymentMethod === 'credit-card'}
                    onChange={() => setPaymentMethod('credit-card')}
                  />
                  <label htmlFor="credit-card" className="flex-grow">Credit Card</label>
                  <div className="flex space-x-2">
                    <div className="w-10 h-6 bg-blue-200 rounded-sm"></div>
                    <div className="w-10 h-6 bg-red-200 rounded-sm"></div>
                    <div className="w-10 h-6 bg-blue-300 rounded-sm"></div>
                  </div>
                </div>
                <div className="flex items-center p-4 border rounded-lg">
                  <input 
                    type="radio" 
                    name="payment" 
                    id="paypal" 
                    className="mr-3"
                    checked={paymentMethod === 'paypal'}
                    onChange={() => setPaymentMethod('paypal')}
                  />
                  <label htmlFor="paypal" className="flex-grow">PayPal</label>
                  <div className="w-12 h-6 bg-blue-100 rounded-sm"></div>
                </div>
              </div>
              
              {paymentMethod === 'credit-card' && (
                <div className="mt-6 space-y-4">
                  <div>
                    <label className="block mb-1 text-gray-700">Card Number</label>
                    <input type="text" placeholder="1234 5678 9012 3456" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div>
                      <label className="block mb-1 text-gray-700">Expiration Date</label>
                      <input type="text" placeholder="MM/YY" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                    <div>
                      <label className="block mb-1 text-gray-700">Security Code</label>
                      <input type="text" placeholder="CVC" className="w-full px-4 py-2 border rounded-lg" />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-1 text-gray-700">Name on Card</label>
                    <input type="text" className="w-full px-4 py-2 border rounded-lg" />
                  </div>
                </div>
              )}
            </div>
          </div>
          
          <div className="md:w-1/3">
            <div className="sticky p-6 rounded-lg bg-gray-50 top-24">
              <h3 className="mb-4 font-bold">Order Summary</h3>
              <div className="mb-6 space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">$199.99</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-medium">$9.99</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-gray-200">
                  <span className="font-bold">Total</span>
                  <span className="font-bold">$209.98</span>
                </div>
              </div>
              
              <button className="w-full px-6 py-3 mb-3 text-white bg-black rounded-full hover:bg-gray-800 btn-hover">
                Complete Order
              </button>
              <Link to="/cart" className="block w-full px-6 py-3 text-center border border-black rounded-full btn-hover">
                Back to Cart
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout