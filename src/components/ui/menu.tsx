export const Menu = () => (
  <div className="w-full">
    {/* Desktop layout - single row */}
    <div className="hidden lg:block">
      <div className="flex justify-center items-start gap-8 xl:gap-12 2xl:gap-16 max-w-7xl mx-auto px-4">
        {/* Products Column */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base xl:text-lg mb-3 xl:mb-4 text-center text-black">Products</h3>
          <ul className="space-y-1.5 xl:space-y-2 text-xs xl:text-sm text-center">
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Custom Kitchens</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Walk-in Closets</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Luxury Bathrooms</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Home Theaters</li>
          </ul>
        </div>

        {/* Services Column */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base xl:text-lg mb-3 xl:mb-4 text-center text-black">Services</h3>
          <ul className="space-y-1.5 xl:space-y-2 text-xs xl:text-sm text-center">
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Design Consultation</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">3D Visualization</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Professional Installation</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">Maintenance</li>
          </ul>
        </div>

        {/* Contact Column */}
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-base xl:text-lg mb-3 xl:mb-4 text-center text-black">Contact</h3>
          <ul className="space-y-1.5 xl:space-y-2 text-xs xl:text-sm text-center">
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">📞 (555) 123-4567</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">✉️ info@harmonibuilders.com</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">📍 123 Design Street</li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1">🕒 Mon-Fri 9AM-6PM</li>
          </ul>
        </div>
      </div>
    </div>

    {/* Mobile/Tablet layout - stacked */}
    <div className="block lg:hidden">
      <div className="space-y-6 px-2 sm:px-4">
        {/* Products Section */}
        <div>
          <h3 className="font-bold text-base sm:text-lg mb-3 text-black border-b border-gray-200/50 pb-2">Products</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Custom Kitchens
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Walk-in Closets
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Luxury Bathrooms
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Home Theaters
            </li>
          </ul>
        </div>

        {/* Services Section */}
        <div>
          <h3 className="font-bold text-base sm:text-lg mb-3 text-black border-b border-gray-200/50 pb-2">Services</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Design Consultation
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              3D Visualization
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Professional Installation
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50">
              Maintenance
            </li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="font-bold text-base sm:text-lg mb-3 text-black border-b border-gray-200/50 pb-2">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50 flex items-center gap-2">
              <span>📞</span>
              <span>(555) 123-4567</span>
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50 flex items-center gap-2">
              <span>✉️</span>
              <span>info@harmonibuilders.com</span>
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50 flex items-center gap-2">
              <span>📍</span>
              <span>123 Design Street</span>
            </li>
            <li className="hover:text-gray-600 cursor-pointer transition-colors duration-200 py-1.5 px-2 rounded hover:bg-gray-50 flex items-center gap-2">
              <span>🕒</span>
              <span>Mon-Fri 9AM-6PM</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
)