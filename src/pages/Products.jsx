import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import { fetchProducts, fetchCategories } from '../services/api'
import { Loader } from 'lucide-react'

const Products = () => {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)
  const [currentPage, setCurrentPage] = useState(1)
  const [total, setTotal] = useState(0)
  const productsPerPage = 12

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      const [productsData, categoriesData] = await Promise.all([
        fetchProducts(productsPerPage),
        fetchCategories()
      ])
      
      setProducts(productsData.products)
      setTotal(productsData.total)
      setCategories(categoriesData)
      setLoading(false)
    }
    
    loadData()
  }, [])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
    // In a real app, you would fetch products for the selected category
  }

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage)
    // In a real app, you would fetch products for the new page
  }

  if (loading) {
    return (
      <div className="container flex justify-center px-4 py-16 mx-auto">
        <Loader className="animate-spin text-nordic-blue" size={48} />
      </div>
    )
  }

  return (
    <div className="container px-4 py-8 mx-auto">
      <div className="flex flex-col md:flex-row">
        {/* Sidebar with filters */}
        <aside className="pr-0 mb-8 md:w-1/4 md:pr-8 md:mb-0">
          <CategoryFilter 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />
        </aside>
        
        {/* Products grid */}
        <div className="md:w-3/4">
          <div className="flex items-center justify-between mb-8 animate-fade-in">
            <h1 className="text-3xl font-bold">All Products</h1>
            <div>
              <select className="px-3 py-2 transition-colors duration-300 bg-white border rounded border-nordic-gray dark:bg-nordic-dark dark:text-nordic-light">
                <option>Default Sorting</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Most Popular</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <ProductCard 
                key={product.id} 
                product={product}
                animationDelay={index * 0.1}
              />
            ))}
          </div>
          
          {/* Pagination */}
          <div className="flex justify-center mt-12 animate-fade-in">
            <nav className="flex items-center space-x-2">
              <button 
                className="px-4 py-2 transition-colors duration-300 border rounded border-nordic-gray hover:bg-nordic-gray dark:hover:bg-gray-700 disabled:opacity-50"
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
              >
                Previous
              </button>
              
              {[...Array(Math.ceil(total / productsPerPage)).keys()].map(num => (
                <button
                  key={num}
                  className={`px-4 py-2 rounded border transition-colors duration-300 ${
                    currentPage === num + 1
                      ? 'bg-nordic-blue text-white border-nordic-blue'
                      : 'border-nordic-gray hover:bg-nordic-gray dark:hover:bg-gray-700'
                  }`}
                  onClick={() => handlePageChange(num + 1)}
                >
                  {num + 1}
                </button>
              ))}
              
              <button 
                className="px-4 py-2 transition-colors duration-300 border rounded border-nordic-gray hover:bg-nordic-gray dark:hover:bg-gray-700 disabled:opacity-50"
                disabled={currentPage === Math.ceil(total / productsPerPage)}
                onClick={() => handlePageChange(currentPage + 1)}
              >
                Next
              </button>
            </nav>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products