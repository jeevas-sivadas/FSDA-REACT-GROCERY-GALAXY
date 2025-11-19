const Footer = () => {
  return (
    <footer className="bg-black text-white py-5">
      <div className="container mx-auto flex flex-wrap justify-between max-w-6xl px-4">
        {/* Branding and About */}
        <div className="w-full sm:w-1/2 md:w-1/4 p-2 text-center sm:text-left">
          <h2 className="text-xl font-bold">Grocery Galaxy!</h2>
          <p>An Online Grocery Store</p>
        </div>

        {/* Customer Support */}
        <div className="w-full sm:w-1/2 md:w-1/4 p-2 text-center sm:text-left">
          <h4 className="mb-2 text-yellow-400 text-lg font-semibold">Customer Service</h4>
          <ul className="list-none p-0 space-y-1">
            <li>📞 Phone: +1 800-123-4567</li>
            <li>✉️ Email: support@grocerygalaxy.com</li>
            <li>💬 Live Chat: Available 24/7</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="w-full sm:w-1/2 md:w-1/4 p-2 text-center sm:text-left">
          <h4 className="mb-2 text-yellow-400 text-lg font-semibold">Quick Links</h4>
          <ul className="list-none p-0 space-y-1">
            <li><a href="/home" className="text-white hover:underline">Home</a></li>
            <li><a href="/new-arrivals" className="text-white hover:underline">New Arrivals</a></li>
            <li><a href="/best-sellers" className="text-white hover:underline">Best Sellers</a></li>
            <li><a href="/categories" className="text-white hover:underline">Shop by Category</a></li>
            <li><a href="/clearance-sale" className="text-white hover:underline">Clearance Sale</a></li>
          </ul>
        </div>

        {/* Policies */}
        <div className="w-full sm:w-1/2 md:w-1/4 p-2 text-center sm:text-left">
          <h4 className="mb-2 text-yellow-400 text-lg font-semibold">Company Info</h4>
          <ul className="list-none p-0 space-y-1">
            <li><a href="/about-us" className="text-white hover:underline">About Us</a></li>
            <li><a href="/careers" className="text-white hover:underline">Careers</a></li>
            <li><a href="/privacy-policy" className="text-white hover:underline">Privacy Policy</a></li>
            <li><a href="/terms-and-conditions" className="text-white hover:underline">Terms & Conditions</a></li>
          </ul>
        </div>

        {/* Newsletter and Social Links */}
        <div className="w-full p-2 text-center sm:text-left">
          <h4 className="mb-2 text-yellow-400 text-lg font-semibold">Stay Connected</h4>
          <p>Join our mailing list for exclusive discounts and the latest tech news.</p>
          <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
            <input type="email" placeholder="Enter your email" className="w-full sm:w-auto flex-1 p-2 border-2 border-yellow-400 rounded focus:border-wheat focus:outline-none" />
            <button className="bg-yellow-400 text-black px-4 py-3 rounded hover:bg-yellow-200">Subscribe</button>
          </div>
          <div className="flex justify-center sm:justify-start space-x-3 mt-3">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Facebook</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Twitter</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">Instagram</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white hover:underline">LinkedIn</a>
          </div>
        </div>
      </div>
      <div className="text-center mt-5 border-t border-yellow-400 pt-2">
        <p>&copy; 2025 Grocery Galaxy. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
