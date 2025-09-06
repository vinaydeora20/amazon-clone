// OrderDetails.js
import React from 'react';

const OrderDetails = () => {
  return (
    <div className="p-4">
      <h1 className="text-xl font-bold mb-4">Arriving today</h1>
      <button className="text-blue-500 mb-6">See all orders</button>

      <div className="border-t border-b border-gray-200 py-4 mb-4">
        <h2 className="font-semibold mb-2">Shipped</h2>
        <p className="text-sm text-gray-600 mb-4">Package arrived at an Amazon facility</p>

        <div className="mb-4">
          <div className="flex items-center mb-2">
            <span className="w-4 h-4 bg-green-500 rounded-full mr-2"></span>
            <span className="font-medium">Ordered</span>
          </div>
          <div className="flex items-center mb-2">
            <span className="w-4 h-4 bg-green-500 rounded-full mr-2"></span>
            <span className="font-medium">Shipped</span>
          </div>
          <div className="flex items-center mb-2">
            <span className="w-4 h-4 border-2 border-gray-300 rounded-full mr-2"></span>
            <span className="text-gray-500">Out for delivery</span>
          </div>
          <div className="flex items-center">
            <span className="w-4 h-4 border-2 border-gray-300 rounded-full mr-2"></span>
            <span className="text-gray-500">Delivered</span>
          </div>
        </div>

        <div className="flex space-x-4 mb-4">
          <button className="text-blue-500">Update delivery instructions</button>
          <button className="text-blue-500">Share tracking</button>
        </div>
      </div>

      <div className="mb-4">
        <h2 className="font-semibold mb-2">Shipped with Amazon</h2>
        <p className="text-sm text-gray-600">Tracking ID: 165611650775</p>
        <button className="text-blue-500">See all updates</button>
      </div>

      <div>
        <h2 className="font-semibold mb-2">Shipping Address</h2>
        <p className="text-sm text-gray-600">
          Vijay pratap singh<br />
          Vijay Heights flat no 408<br />
          Vijay Heights Ajmer Road, Keshupura, Jaipur, Rajasthan<br />
          JAIPUR, RAJASTHAN 302026
        </p>
      </div>
    </div>
  );
};

export default OrderDetails;