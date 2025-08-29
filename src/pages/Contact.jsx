const Contact = () => {
  return (
    <div className="py-20 bg-white">
      <div className="container max-w-4xl px-4 mx-auto">
        <h2 className="mb-8 text-3xl font-bold text-center">Contact Us</h2>
        
        <div className="flex flex-col gap-12 mb-16 md:flex-row">
          <div className="md:w-1/2">
            <h3 className="mb-4 text-2xl font-bold">Get in Touch</h3>
            <p className="mb-6 text-gray-600">
              Have questions about our products or need assistance with an order? 
              Our team is here to help.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start">
                <span className="mr-4 text-gray-500">📧</span>
                <div>
                  <h4 className="font-bold">Email</h4>
                  <p className="text-gray-600">hello@nordics.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="mr-4 text-gray-500">📞</span>
                <div>
                  <h4 className="font-bold">Phone</h4>
                  <p className="text-gray-600">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="mr-4 text-gray-500">📍</span>
                <div>
                  <h4 className="font-bold">Address</h4>
                  <p className="text-gray-600">
                    123 Design Street<br />
                    Portland, OR 97205<br />
                    United States
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="md:w-1/2">
            <h3 className="mb-4 text-2xl font-bold">Send Us a Message</h3>
            <form className="space-y-4">
              <div>
                <label className="block mb-1 text-gray-700">Name</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block mb-1 text-gray-700">Email</label>
                <input type="email" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block mb-1 text-gray-700">Subject</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" />
              </div>
              <div>
                <label className="block mb-1 text-gray-700">Message</label>
                <textarea rows="4" className="w-full px-4 py-2 border rounded-lg"></textarea>
              </div>
              <button className="px-6 py-3 text-white bg-black rounded-full hover:bg-gray-800 btn-hover">
                Send Message
              </button>
            </form>
          </div>
        </div>
        
        <div>
          <h3 className="mb-4 text-2xl font-bold">Visit Our Showroom</h3>
          <div className="flex items-center justify-center h-64 mb-4 bg-gray-200 rounded-lg">
            <img src="https://static.vecteezy.com/system/resources/thumbnails/036/134/027/small_2x/world-map-on-white-background-vector.jpg" alt="" />
          </div>
          <p className="text-gray-600">
            Our Portland showroom is open Monday to Friday, 10am to 6pm. 
            Come see our products in person and speak with our design consultants.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Contact