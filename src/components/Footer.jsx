import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebook, FaPinterest, FaTwitter } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="py-12 mt-auto bg-gray-100 border-t">
      <div className="container px-4 mx-auto">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div>
            <h3 className="mb-4 text-xl font-bold">Mr.Tom</h3>
            <p className="text-gray-600">Scandinavian-inspired home goods that blend functionality with timeless design.</p>
          </div>
          <div>
            <h4 className="mb-4 font-bold">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/shop" className="text-gray-600 hover:text-black">All Products</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-black">New Arrivals</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black">Best Sellers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-bold">About</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-gray-600 hover:text-black">Our Story</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-black">Sustainability</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black">Careers</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-bold">Customer Service</h4>
            <ul className="space-y-2">
              <li><Link to="/contact" className="text-gray-600 hover:text-black">Contact Us</Link></li>
              <li><a href="#" className="text-gray-600 hover:text-black">FAQs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-black">Shipping & Returns</a></li>
            </ul>
          </div>
        </div>
       
       
      </div>
    </footer>
  )
}

export default Footer