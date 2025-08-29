import { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

const ProductDetail = ({ products, addToCart }) => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)

  const product = products.find(p => p.id === parseInt(id))

  if (!product) {
    return (
      <div className="py-20 bg-white">
        <div className="container px-4 mx-auto text-center">
          <h2 className="mb-4 text-2xl font-bold">Product not found</h2>
          <Link to="/shop" className="text-blue-600 hover:underline">
            Return to shop
          </Link>
        </div>
      </div>
    )
  }

  const updateQuantity = (change) => {
    setQuantity(prev => Math.max(1, prev + change))
  }

  const handleAddToCart = () => {
    addToCart(product, quantity)
    navigate('/cart')
  }

  return (
    <div className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <Link to="/shop" className="flex items-center mb-8 text-gray-700 hover:text-black">
          <span className="mr-2">←</span> Back to Shop
        </Link>
        
        <div className="flex flex-col gap-12 md:flex-row">
          <div className="md:w-1/2">
            <div className="flex items-center justify-center mb-4 overflow-hidden bg-gray-100 rounded-xl h-96">
              <img src={product.image} alt={product.name} className="object-contain w-full h-full p-8" />
            </div>
          </div>
          
          <div className="md:w-1/2">
            <h1 className="mb-4 text-3xl font-bold">{product.name}</h1>
            <div className="flex items-center mb-4">
              <div className="mr-2 text-yellow-400">
                {'★'.repeat(Math.floor(product.rating.rate))}
                {'☆'.repeat(5 - Math.floor(product.rating.rate))}
              </div>
              <span className="text-sm text-gray-500">({product.rating.count} reviews)</span>
            </div>
            <p className="mb-6 text-2xl font-bold">${product.price.toFixed(2)}</p>
            <p className="mb-8 text-gray-600">{product.description}</p>
            
            <div className="mb-8">
              <h3 className="mb-2 font-bold">Quantity</h3>
              <div className="flex items-center">
                <button className="px-3 py-1 bg-gray-200 rounded-l" onClick={() => updateQuantity(-1)}>-</button>
                <span className="px-4 py-1 bg-gray-100">{quantity}</span>
                <button className="px-3 py-1 bg-gray-200 rounded-r" onClick={() => updateQuantity(1)}>+</button>
              </div>
            </div>
            
            <button 
              className="w-full px-8 py-3 mb-4 text-white bg-black rounded-full hover:bg-gray-800 btn-hover" 
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
            <button className="w-full px-8 py-3 border border-black rounded-full btn-hover">
              Buy Now
            </button>
          </div>
        </div>
        
        <div className="mt-16">
          <h2 className="mb-6 text-2xl font-bold">Product Details</h2>
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="mb-2 font-bold">Category</h3>
              <p className="text-gray-600 capitalize">{product.category}</p>
            </div>
            <div>
              <h3 className="mb-2 font-bold">Rating</h3>
              <p className="text-gray-600">{product.rating.rate} out of 5 stars ({product.rating.count} reviews)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail