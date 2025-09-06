
import { FaSearch, FaShoppingCart, FaMapMarkerAlt, FaChevronDown } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';
import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { CgProfile } from "react-icons/cg";
import amazonLogo from '../assets/images/amazon.png'; // adjust the path based on your file structure


const Navbar = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(true);
  const [ amzonMobileMenuOpen,   setAmzonMobileMenuOpen] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchRef = useRef(null);
  const navigate = useNavigate();
  // Sample product data for suggestions
  const productData = [
    "MacBook Pro ",
    "Apple iPad Pro 13",
     "iPhone 16",
     "Apple Watch Series 10 ",
     "Apple Watch Series 10 [GPS + Cellular 42 mm]",
      "Apple 2025 MacBook Air ",
      "iPhone 16 Pro Max 1 TB:",
      "iPhone 16 Pro Max ",
    "iPhone 16 Pro Max 256 GB",
    "Apple 2024 MacBook Pro Laptop ",
    "Apple 2025 MacBook Air ",
    "Apple 2025 MacBook Air (13-inch)",
  ];

  // Handle click outside to close suggestions
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Generate suggestions based on input
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }

    const delayDebounceFn = setTimeout(() => {
      const filtered = productData.filter(item =>
        item.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    }, 200);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleSuggestionClick = (suggestion) => {
    setSearchQuery(suggestion);
    setShowSuggestions(false);
    navigate(`/suggested-products/${encodeURIComponent(suggestion)}`);

    // Here you would typically redirect to search results
  };

  return (
    <>
      {/* Main Navbar */}
      <nav className="bg-[#232f3e]  text-white min-h-[60px] flex flex-col">
        {/* Top Row */}
        <div className="flex items-center justify-between px-2 py-1 sm:px-4">
          {/* Left Side - Mobile */}
          <div className="flex items-center sm:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 mr-1 mb-[10px]"
            >
              {mobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
            </button>

           <Link
  to="/"
  className="mr-2 flex items-center"
  onClick={() => setSearchQuery('')}
>
 <img
                src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
                alt="Amazon.in"
                className="h-6 object-contain"
              />
  <span className="text-lg font-semibold text-white mb-[14px] ">.in</span>
</Link>

          </div>

          {/* Left Side - Desktop */}
          <div className="hidden sm:flex items-center">
            <Link to="/" className="mr-4">
              <img
                src="https://pngimg.com/uploads/amazon/amazon_PNG11.png"
                alt="Amazon.in"
                className="h-6 object-contain"
              />
            </Link>

            <div className="hidden md:flex items-center mr-4 border border-transparent hover:border-white px-2 py-1 cursor-pointer">
              <FaMapMarkerAlt className="mr-1 text-gray-300" />
              <div>
                <div className="text-xs text-gray-300 leading-3">Deliver to</div>
                <div className="text-sm font-bold leading-3">India</div>
              </div>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden sm:flex flex-1 max-w-[900px] mx-4 relative" ref={searchRef}>
            <div className="flex w-full h-10">
              <select className="h-full px-2 bg-gray-100 rounded-l-md text-black text-xs border-r border-gray-300 focus:outline-none">
                <option>All</option>
                <option>Amazon Devices</option>
                <option>Electronics</option>
              </select>
              <input
                type="text"
                className="flex-grow px-3 text-black outline-none"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery && setShowSuggestions(true)}
              />
              <button className="h-full w-12 bg-[#FEBD69] hover:bg-[#F3A847] rounded-r-md flex items-center justify-center">
                <FaSearch className="text-[#232F3E]" />
              </button>
            </div>

            {/* Autosuggestions Dropdown - Desktop */}
            {showSuggestions && (
              <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 shadow-lg z-50">
                {suggestions.map((item, index) => (
                  <div
                    key={index}
                    className="px-3 py-2 hover:bg-[#F7FAFA] cursor-pointer text-black text-sm"
                    onClick={() => handleSuggestionClick(item)}
                  >
                    {item}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Side - Desktop */}
          <div className="hidden sm:flex items-center">
            <div className="px-2 border border-transparent hover:border-white cursor-pointer">
              <div className="text-xs leading-3">Hello, Sign in</div>
              <div className="text-sm font-bold flex items-center leading-3">
                Account & Lists <FaChevronDown className="ml-1 text-xs" />
              </div>
            </div>

            <div className="px-2 border border-transparent hover:border-white cursor-pointer hidden lg:block">
              <div className="text-xs leading-3">Returns</div>
              <div className="text-sm font-bold leading-3">& Orders</div>
            </div>

            <Link
              to="/cart"
              className="flex items-center px-2 border border-transparent hover:border-white"
            >
              <div className="relative">
                <FaShoppingCart className="text-2xl" />
                <span className="absolute -top-1 -right-1 bg-[#F3A847] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              </div>
              <span className="ml-1 hidden md:inline font-bold">Cart</span>
            </Link>
          </div>

          {/* Right Side - Mobile */}
          <div className="flex items-center sm:hidden">
            <button onClick={() => setAmzonMobileMenuOpen(!amzonMobileMenuOpen)} className="p-2 text-white mb-[10px] flex items-center space-x-1">
              <span className='font-semibold'>Vinay Deora </span>
              <CgProfile size={24} />
            </button>

            <Link to="/cart" className="p-2 relative mb-[10px]">
              <FaShoppingCart size={20} />
              {cartItems.length > 0 && (
                <span className="absolute top-0 right-0 bg-[#F3A847] text-black text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItems.length}
                </span>
              )}
            </Link>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {showMobileSearch && (
          <div className="sm:hidden px-2 py-2 bg-[#232f3e] relative" ref={searchRef}>
            <div className="flex h-10">
              <input
                type="text"
                className="flex-grow px-3 rounded-l-md text-black outline-none"
                placeholder="Search Amazon.in"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery && setShowSuggestions(true)}
              />
              <button className="w-12 bg-[#FEBD69] rounded-r-md flex items-center justify-center">
                <FaSearch className="text-[#232F3E]" />
              </button>
            </div>
            <div className="flex text-white text-sm mt-2 ">
              <button className="hover:underline font-bold">
                Shop by<br />Category
              </button>
              <button className="hover:underline px-4 font-bold">Deals</button>
              <button className="hover:underline font-bold">Sell</button>
            </div>
 
            {showSuggestions && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-300 shadow-lg z-50">
              {suggestions.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-[#F7FAFA] cursor-pointer text-black text-sm"
                  onClick={() => handleSuggestionClick(item)}
                >
                  <svg
                    className="w-4 h-4 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
                    />
                  </svg>
                  {item}
                </div>
              ))}
            </div>
          )}

          </div>
        )}

        {/* Secondary Nav - Desktop */}
        <div className="hidden sm:flex items-center bg-[#232F3E] text-white text-sm px-4 h-10 overflow-x-auto">
          <div className="flex items-center h-full">
            <div className="flex items-center h-full px-2 border border-transparent hover:border-white cursor-pointer">
              <HiMenu className="mr-1" />
              <span>All</span>
            </div>
            <div className="h-full px-2 border border-transparent hover:border-white cursor-pointer flex items-center">Today's Deals</div>
            <div className="h-full px-2 border border-transparent hover:border-white cursor-pointer flex items-center">Customer Service</div>
            <div className="h-full px-2 border border-transparent hover:border-white cursor-pointer flex items-center">Registry</div>
            <div className="h-full px-2 border border-transparent hover:border-white cursor-pointer flex items-center">Gift Cards</div>
            <div className="h-full px-2 border border-transparent hover:border-white cursor-pointer flex items-center">Sell</div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setMobileMenuOpen(false)}
          />

          <div className="relative bg-white w-80 h-full overflow-y-auto">
            <div className="bg-[#232f3e] text-white p-4 flex items-center">
              <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
                <span className="text-[#232F3E] font-bold">A</span>
              </div>
              <div className="font-bold">Hello , Naveen</div>
            </div>

            <div className="border-b border-gray-200">
              <h3 className="font-bold text-lg px-4 py-3 bg-gray-100">Shop By Department</h3>
              <ul className="divide-y divide-gray-200">
                <li className="px-4 py-3">Electronics</li>
                <li className="px-4 py-3">Computers</li>
                <li className="px-4 py-3">Smart Home</li>
                <li className="px-4 py-3">Arts & Crafts</li>
                <li className="px-4 py-3">See All</li>
              </ul>
            </div>

            <div className="border-b border-gray-200">
              <h3 className="font-bold text-lg px-4 py-3 bg-gray-100">Programs & Features</h3>
              <ul className="divide-y divide-gray-200">
                <li className="px-4 py-3">Amazon Prime</li>
                <li className="px-4 py-3">Gift Cards</li>
                <li className="px-4 py-3">Amazon Pay</li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-lg px-4 py-3 bg-gray-100">Help & Settings</h3>
              <ul className="divide-y divide-gray-200">
                <li className="px-4 py-3">
                  <Link to="/" onClick={() => setMobileMenuOpen(false)}>Your Account</Link>
                </li>
                <li className="px-4 py-3">
                  <Link to="/cart" onClick={() => setMobileMenuOpen(false)}>Your Cart ({cartItems.length})</Link>
                </li>
                 <li className="px-4 py-3">
                  <Link to="/order-item" onClick={() => setMobileMenuOpen(false)}>Orderd Item ({cartItems.length})</Link>
                </li>
                
                <li className="px-4 py-3">Customer Service</li>
                <li className="px-4 py-3">Sign Out</li>
              </ul>
            </div>
          </div>
        </div>
      )}
   {/* Mobile Menu */}
     {amzonMobileMenuOpen && (
  <div className="fixed inset-0 z-50">
    <div
      className="absolute inset-0 bg-black bg-opacity-50"
      onClick={() => setAmzonMobileMenuOpen(false)}
    />

    <div className="absolute right-0 bg-white w-80 h-full overflow-y-auto shadow-lg">
      {/* Header */}
      <div className="bg-[#232f3e]  text-white p-4 flex items-center">
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mr-3">
          <span className="text-[#232F3E] font-bold">A</span>
        </div>
        <div className="font-bold">Hello, Naveen</div>
      </div>

      {/* Profile Section */}
      <div className="border-b border-gray-300">
        <div className="flex justify-between items-center px-4 py-3">
          <h3 className="font-bold text-lg">Profile</h3>
          <button className="text-blue-600 text-sm font-medium">See All</button>
        </div>
        <ul className="divide-y divide-gray-200">
          <li className="px-4 py-3 text-sm text-gray-700">
            Please pick a profile to start your personalised experience
          </li>
          <li className="px-4 py-3">Switch Accounts</li>
          <li className="px-4 py-3">Sign Out</li>
        </ul>
      </div>

      {/* Your Orders Section */}
      <div className="border-b border-gray-300">
        <div className="flex justify-between items-center px-4 py-3">
          <h3 className="font-bold text-lg">Your Orders</h3>
          <button className="text-blue-600 text-sm font-medium">See All</button>
        </div>
        <ul className="divide-y divide-gray-200">
          <li
                  className="px-4 py-3 cursor-pointer hover:bg-gray-100"
                  onClick={() => {
                    setAmzonMobileMenuOpen(false); // close menu
                    navigate('/orders'); // go to route
                  }}
                >
                  Track and Manage Your Orders
                </li>
          <li className="px-4 py-3">Buy Again</li>
          <li className="px-4 py-3">Returns Centre</li>
          <li className="px-4 py-3">Delivery Speeds & Charges</li>
          <li className="px-4 py-3">Customer Service</li>
        </ul>
      </div>

      {/* Your Account Section */}
      <div className="border-b border-gray-300">
        <div className="flex justify-between items-center px-4 py-3">
          <h3 className="font-bold text-lg">Your Account</h3>
          <button className="text-blue-600 text-sm font-medium">See All</button>
        </div>
        <ul className="divide-y divide-gray-200">
          <li className="px-4 py-3">Lists</li>
        </ul>
      </div>
    </div>
  </div>
)}

     
    </>
  );
};

export default Navbar;