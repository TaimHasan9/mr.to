import { Link } from 'react-router-dom'

const ProductCard = ({ product, addToCart }) => {
  const truncatedTitle = product.name.length > 50 
    ? product.name.substring(0, 50) + '...' 
    : product.name

  return (
    <div className="flex flex-col h-full overflow-hidden bg-white shadow-md product-card rounded-xl">
      <Link to={`/product/${product.id}`} className="h-64 overflow-hidden">
        <img src={product.image} alt={product.name} className="object-contain w-full h-full p-4" />
      </Link>
      <div className="flex-grow p-6">
        <Link to={`/product/${product.id}`}>
          <h3 className="mb-2 font-bold hover:text-blue-600">{truncatedTitle}</h3>
        </Link>
        <p className="mb-4 text-gray-600 capitalize">{product.category}</p>
        <div className="flex items-center mb-2">
          <div className="mr-2 text-yellow-400">
            {'★'.repeat(Math.floor(product.rating.rate))}
            {'☆'.repeat(5 - Math.floor(product.rating.rate))}
          </div>
          <span className="text-sm text-gray-500">({product.rating.count})</span>
        </div>
        <p className="text-xl font-bold">${product.price.toFixed(2)}</p>
      </div>
      <div className="p-4 border-t">
        <button 
          className="w-full py-2 text-white transition-colors bg-black rounded hover:bg-gray-800 btn-hover"
          onClick={() => addToCart(product, 1)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  )
}

export default ProductCard