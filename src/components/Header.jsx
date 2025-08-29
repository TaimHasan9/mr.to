import { Link } from 'react-router-dom'
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa'
import MobileMenu from './MobileMenu'

const Header = ({ cart, toggleMobileMenu, mobileMenuOpen }) => {
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0)

  return (
    <>
      <nav className="sticky top-0 z-50 py-4 bg-white shadow-sm">
        <div className="container flex items-center justify-between px-4 mx-auto">
          <Link to="/" className="text-2xl font-bold transition-all duration-500 hover:tracking-wider">
            Mr.Tom
          </Link>
          
          <div className="hidden space-x-8 md:flex">
            <Link to="/shop" className="text-gray-600 transition-colors hover:text-gray-800">
              Shop
            </Link>
            <Link to="/about" className="text-gray-600 transition-colors hover:text-gray-800">
              About
            </Link>
            <Link to="/contact" className="text-gray-600 transition-colors hover:text-gray-800">
              Contact
            </Link>
          </div>
          
          <div className="flex items-center space-x-4">
            <div className="relative cursor-pointer">
              <Link to="/cart" className="flex items-center">
                <FaShoppingCart className="text-xl" />
                {cartItemCount > 0 && (
                  <span className="absolute flex items-center justify-center w-5 h-5 text-xs text-white bg-black rounded-full -top-2 -right-2">
                    {cartItemCount}
                  </span>
                )}
              </Link>
            </div>
            
            <button className="text-gray-700 md:hidden" onClick={toggleMobileMenu}>
              <FaBars className="text-xl" />
            </button>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={mobileMenuOpen} onClose={toggleMobileMenu} />
    </>
  )
}

export default Header