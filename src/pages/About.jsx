const About = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container max-w-4xl px-4 mx-auto">
        <h2 className="mb-8 text-3xl font-bold text-center">About Us</h2>
        
        <div className="flex flex-col gap-12 mb-16 md:flex-row">
          <div className="md:w-1/2">
            <div className="flex items-center justify-center h-64 bg-gray-200 rounded-lg">
              <img src="https://images.pexels.com/photos/269077/pexels-photo-269077.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" alt="" />
              
            </div>
          </div>
          <div className="md:w-1/2">
            <h3 className="mb-4 text-2xl font-bold">Our Story</h3>
            <p className="mb-4 text-gray-600">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem voluptatum incidunt blanditiis deserunt cupiditate veniam accusantium sed alias et ipsam! Porro reiciendis repellendus dolor! Numquam autem atque commodi illum deleniti.
            </p>
            <p className="text-gray-600">
              Our mission is to make quality Scandinavian design accessible to everyone while maintaining 
              our commitment to sustainability and craftsmanship.
            </p>
          </div>
        </div>
        
        <div className="mb-16">
          <h3 className="mb-4 text-2xl font-bold">Our Philosophy</h3>
          <p className="mb-4 text-gray-600">
            We believe in the power of good design to improve everyday life. Our products combine form 
            and function with a focus on sustainability and craftsmanship. Every item in our collection 
            is carefully selected for its quality, durability, and timeless aesthetic.
          </p>
        </div>
        
        <div>
          <h3 className="mb-4 text-2xl font-bold">Sustainability</h3>
          <p className="mb-4 text-gray-600">We're committed to responsible sourcing and minimizing our environmental impact:</p>
          <ul className="grid grid-cols-1 gap-4 mb-6 md:grid-cols-2">
            <li className="flex items-start">
              <span className="mr-3 text-green-500">✓</span>
              <span className="text-gray-600">Eco-friendly materials and packaging</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-green-500">✓</span>
              <span className="text-gray-600">Carbon-neutral shipping</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-green-500">✓</span>
              <span className="text-gray-600">Ethical manufacturing practices</span>
            </li>
            <li className="flex items-start">
              <span className="mr-3 text-green-500">✓</span>
              <span className="text-gray-600">Long-lasting, durable products</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default About