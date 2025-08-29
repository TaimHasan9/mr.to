import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import CollectionCard from '../components/CollectionCard'

const Home = ({ products, addToCart }) => {
  const featuredProducts = products.slice(0, 4)
  
  const collections = [
    {
      id: 1,
      name: "Men's Clothing",
      description: "The Rise of Scandinavian Beauty",
      image: "https://cdn.mos.cms.futurecdn.net/APxpQW7E9L9L7sHCCcMucL.jpg",
      category: "men's clothing"
    },
    {
      id: 2,
      name: "Women's Clothing",
      description: "Ceramic Collection",
      image: "https://www.sitongceramics.com/uploads/9D8A9482.jpg",
      category: "women's clothing"
    },
    {
      id: 3,
      name: "Jewelry",
      description: "Beautiful and exquisite jewelry pieces",
      image: "https://jensen-beds.com/media/_versions/product-images/240216-jensen_supreme_nordic_oystergrey320_diva_charon-whitewashed_qudrangular23-2-uppdat-web_feature-medium.jpg",
      category: "jewelery"
    }
  ]

  return (
    <div>
      {/* Hero Section */}
      <div className="py-20 overflow-hidden bg-gradient-to-r from-blue-50 to-indigo-100 md:py-32">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col items-center md:flex-row">
            <div className="mb-12 text-center md:w-1/2 md:mb-0 md:text-left">
              <h1 className="mb-6 text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                Minimalist <br />
                <span className="text-blue-600">Home Collection</span>
              </h1>
              <p className="max-w-md mx-auto mb-8 text-lg text-gray-600 md:mx-0">
                Discover our carefully curated selection of Scandinavian-inspired goods that blend functionality with timeless design.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row md:justify-start">
                <Link
                  to="/shop"
                  className="px-8 py-4 text-center text-white transition-all duration-300 bg-black rounded-full shadow-lg hover:bg-gray-800 btn-hover"
                >
                  Shop Now
                </Link>
                <Link
                  to="/about"
                  className="px-8 py-4 text-center transition-all duration-300 border border-black rounded-full hover:bg-black hover:text-white btn-hover"
                >
                  Learn More
                </Link>
              </div>
            </div>
            <div className="relative md:w-1/2">
              <div className="p-6 bg-white shadow-2xl animate-float rounded-2xl">
                <div className="flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 h-80 rounded-xl">
                  <img
                    src="https://images.finenordic.co.uk/image/common/finenordic-banner/finenordic-banner-ib-laursen-20220225.jpg"
                    alt="Featured Product"
                    className="object-contain w-full h-full p-8"
                  />
                </div>
              </div>
              
            </div>
          </div>
        </div>
      </div>

      {/* Featured Products */}
      <div className="py-20 bg-white">
        <div className="container px-4 mx-auto">
          <h2 className="mb-16 text-3xl font-bold text-center">Featured Products</h2>
          
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} addToCart={addToCart} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Link to="/shop" className="inline-block px-8 py-3 text-white transition-colors bg-black rounded-full hover:bg-gray-800 btn-hover">
              View All Products
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Collections */}
      <div className="py-20 bg-gray-100">
        <div className="container px-4 mx-auto">
          <h2 className="mb-16 text-3xl font-bold text-center">Featured Collections</h2>
          
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {collections.map(collection => (
              <CollectionCard key={collection.id} collection={collection} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home