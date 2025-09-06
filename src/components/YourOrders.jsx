
import React from "react";
import { FiChevronRight } from "react-icons/fi";
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import RelatedProducts from "./RelatedProducts";

const YourOrders = () => {
  const cartItems = useSelector((store) => store.cart.items);

    
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 4); // Always 4th day
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  const formattedDate = futureDate.toLocaleDateString('en-US', options);
  return (
    <div className="max-w-md mx-auto bg-white font-sans text-sm">

      {/* Top banner */}
      <div id="themed-banner-container">
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-3">
          <div className="flex flex-col space-y-1">
            <h1 className="text-lg font-semibold">Your Orders</h1>
          </div>
        </div>
      </div>

      {/* Search + Filter */}
      <div className="flex items-center border border-gray-300 rounded-md mt-3 overflow-hidden">
        <input
          type="text"
          placeholder="Search all orders"
          className="flex-1 px-3 py-2 outline-none text-gray-700 text-sm"
        />
        <button className="bg-white px-4 py-2 border-l text-gray-700 text-sm">Filter</button>
      </div>

      {/* Time range */}
      <div className="text-xs text-gray-500 mt-3 mb-2 text-center">
        Past three months
      </div>

      {/* Orders List */}
      <div className="space-y-4 px-4">
        {cartItems.map((item, index) => (
          <div
            key={index}
            className="flex justify-between items-center border-b pb-3"
          >
                <Link to={`/Shipping/${item.info.id}`} className="flex justify-between items-center">
            <div className="flex gap-4 items-start">
              <img
                src={item.info.images?.[0]}
                alt={item.name}
                className="w-[64px] h-[64px] object-contain"
              />
              <div>
                <div className="font-medium text-green-600 text-[15px]">
            {`Arriving ${formattedDate}`}
                </div>
                <div className="text-gray-600 text-sm mt-[2px]">
                  Order confirmed for <strong>{item.name}</strong>
                </div>
              </div>
            </div>
            </Link>
            <FiChevronRight className="text-gray-500 text-xl" />
          </div>
        ))}
      </div>

      {/* End Notice */}
      <div className="text-center text-sm text-gray-600 mt-6">
        You have reached the end of Your Orders
      </div>

      {/* Sponsored Ad */}
      <div className="mt-4 p-3 border rounded-lg bg-white shadow-sm flex gap-4 mx-4">
        <img
          src="https://m.media-amazon.com/images/I/71wT57gW0hL._AC_PT0_BL0_SX257_SY250_FMwebp_PQ70_.jpg"
          alt="sponsored"
          className="w-[80px] h-[80px] object-contain"
        />
        <div className="flex-1 text-sm">
          <div className="text-red-600 text-xs font-semibold">
            15% off <span className="ml-1 text-black">Limited time deal</span>
          </div>
          <div className="font-medium">HP Smartchoice Victus...</div>
          <div className="font-bold text-lg">
            ₹68,990.00{" "}
            <span className="line-through text-sm text-gray-500 ml-2">
              ₹81,202.00
            </span>
          </div>
          <div className="text-yellow-600 text-xs font-medium mt-1">
            ✔ prime
          </div>
        </div>
      </div>
      <RelatedProducts/>
    </div>
  );
};

export default YourOrders;
