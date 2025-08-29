import { Link } from 'react-router-dom'

const CollectionCard = ({ collection }) => {
  return (
    <div className="relative overflow-hidden bg-gray-100 cursor-pointer collection-card rounded-xl h-96 group">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/60 to-transparent"></div>
      <img
        src={collection.image}
        alt={collection.name}
        className="object-cover w-full h-full"
      />
      <div className="relative z-20 flex items-end h-full p-8">
        <div>
          <h3 className="mb-2 text-2xl font-bold text-white">{collection.name}</h3>
          <p className="mb-4 text-gray-200">{collection.description}</p>
          <Link
            to={`/shop?category=${collection.category}`}
            className="inline-block px-4 py-2 text-white transition-all duration-300 border border-white rounded-full hover:bg-white hover:text-black btn-hover"
          >
            View Collection
          </Link>
        </div>
      </div>
    </div>
  )
}

export default CollectionCard