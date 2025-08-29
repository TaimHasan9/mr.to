import { useState } from 'react'
import ProductCard from '../components/ProductCard'

const Shop = ({ products, addToCart }) => {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState('all')

  const categories = ['all', 'men\'s clothing', 'women\'s clothing', 'jewelery', 'electronics']

  const filteredProducts = products.filter(product => {
    const categoryMatch = selectedCategory === 'all' || product.category === selectedCategory
    
    let priceMatch = true
    if (priceRange === 'low') {
      priceMatch = product.price < 25
    } else if (priceRange === 'mid') {
      priceMatch = product.price >= 25 && product.price <= 100
    } else if (priceRange === 'high') {
      priceMatch = product.price > 100
    }
    
    return categoryMatch && priceMatch
  })

  return (
    <div className="py-20 bg-white">
      <div className="container px-4 mx-auto">
        <h2 className="mb-8 text-3xl font-bold">All Products</h2>
        
        <div className="flex flex-col gap-8 md:flex-row">
          {/* Filters */}
          <div className="md:w-1/4">
            <div className="sticky p-6 rounded-lg bg-gray-50 top-24">
              <h3 className="mb-4 font-bold">Categories</h3>
              <ul className="space-y-2">
                {categories.map(category => (
                  <li key={category}>
                    <button 
                      className={`text-left capitalize ${selectedCategory === category ? 'font-bold text-black' : 'text-gray-700 hover:text-black'}`}
                      onClick={() => setSelectedCategory(category)}
                    >
                      {category}
                    </button>
                  </li>
                ))}
              </ul>
              
              <h3 className="mt-6 mb-4 font-bold">Price</h3>
              <div className="space-y-2">
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    id="price-all" 
                    name="price" 
                    className="mr-2" 
                    checked={priceRange === 'all'}
                    onChange={() => setPriceRange('all')}
                  />
                  <label htmlFor="price-all">All Prices</label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    id="price-low" 
                    name="price" 
                    className="mr-2"
                    checked={priceRange === 'low'}
                    onChange={() => setPriceRange('low')}
                  />
                  <label htmlFor="price-low">Under $25</label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    id="price-mid" 
                    name="price" 
                    className="mr-2"
                    checked={priceRange === 'mid'}
                    onChange={() => setPriceRange('mid')}
                  />
                  <label htmlFor="price-mid">$25 - $100</label>
                </div>
                <div className="flex items-center">
                  <input 
                    type="radio" 
                    id="price-high" 
                    name="price" 
                    className="mr-2"
                    checked={priceRange === 'high'}
                    onChange={() => setPriceRange('high')}
                  />
                  <label htmlFor="price-high">Over $100</label>
                </div>
              </div>
            </div>
          </div>
          
          {/* Products */}
          <div className="md:w-3/4">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} addToCart={addToCart} />
              ))}
            </div>
            
            {filteredProducts.length === 0 && (
              <div className="py-12 text-center">
                <p className="text-gray-500">No products found matching your criteria.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Shop