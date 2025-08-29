import { Link } from 'react-router-dom'
import { FaTimes } from 'react-icons/fa'

const MobileMenu = ({ isOpen, onClose }) => {
  return (
    <div className={`mobile-menu fixed inset-0 bg-white z-40 p-8 md:hidden ${isOpen ? 'active' : ''}`}>
      <button className="absolute text-gray-700 top-4 right-4" onClick={onClose}>
        <FaTimes className="text-2xl" />
      </button>
      <div className="flex flex-col mt-16 space-y-6">
        <Link to="/" className="text-2xl font-medium" onClick={onClose}>Home</Link>
        <Link to="/shop" className="text-2xl font-medium" onClick={onClose}>Shop</Link>
        <Link to="/about" className="text-2xl font-medium" onClick={onClose}>About</Link>
        <Link to="/contact" className="text-2xl font-medium" onClick={onClose}>Contact</Link>
        <Link to="/cart" className="text-2xl font-medium" onClick={onClose}>Cart</Link>
      </div>
    </div>
  )
}

export default MobileMenu