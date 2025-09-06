
import React from "react";
import { useParams } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import RelatedProducts from "./RelatedProducts";
import dummyData from '../utils/json/ProductsData/suggestionProductData.json';
import { useSelector } from 'react-redux';

const ShippingDetails = () => {
  const orderDetails = useSelector((state) => state.order.orderDetails);
  const { id } = useParams();

  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 4);
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  const formattedDate = futureDate.toLocaleDateString('en-US', options);

  const productData = dummyData.find(item => item.info.id === id);

  if (!productData) {
    return (
      <div className="text-center mt-10 text-red-500 font-semibold">
        Product not found!
      </div>
    );
  }
const generateTrackingId = () => {
  const prefix = "TRK";
  const randomStr = Math.random().toString(36).substr(2, 9).toUpperCase();
  return `${prefix}-${randomStr}`;
};
  const { name, images } = productData.info;

  const orderStatus = {
    title: "Your order has been placed",
    description: "We’ve received your order and will start processing it soon.",
    steps: ["Ordered", "Shipped", "Out for Delivery", "Delivered"],
    currentStep: 0
  };

  const recipientFirstName = orderDetails?.fullName?.split(" ")[0] || "Customer";
  const trackingId =  generateTrackingId();
  const arrivingText = `Arriving ${formattedDate}`;

  return (
    <div className="max-w-md mx-auto bg-white font-sans text-sm">

      {/* Deliver to Header */}
      <div className="bg-[#003b64] text-white px-4 py-2 text-sm">
        Deliver to {recipientFirstName} - {orderDetails?.pincode || "N/A"}
      </div>

      {/* Arriving Heading */}
      <div className="flex justify-between items-center px-4 py-3 border-b">
        <h2 className="text-base font-semibold text-green-700">{arrivingText}</h2>
        <button className="text-blue-600 text-xs font-medium">See all orders</button>
      </div>

      {/* Product + Status */}
      <div className="px-4 py-3 border-b flex items-start gap-4">
        <img
          src={images?.[0]}
          alt={name}
          className="w-[80px] h-[80px] object-contain"
        />
        <div className="flex-1">
          <h3 className="text-sm font-semibold">{name}</h3>
          <p className="text-xs text-gray-600">Your product has been confirmed and is on the way.</p>
        </div>
      </div>

      {/* Status Info & Progress */}
      <div className="flex-1 p-4">
        <h3 className="text-sm text-center font-bold mb-1">{orderStatus.title}</h3>
        <p className="text-gray-600 text-sm text-center">{orderStatus.description}</p>

        <StepProgress
          steps={orderStatus.steps}
          currentStep={orderStatus.currentStep}
        />

        <div className="flex flex-wrap gap-2 mt-4">
          <button className="border border-gray-300 rounded px-3 py-1 text-xs">
            Update delivery instructions
          </button>
          <button className="border border-gray-300 rounded px-3 py-1 text-xs">
            Request cancellation
          </button>
        </div>
      </div>

      {/* Shipped with Amazon */}
      <div className="px-4 py-3 border-b">
        <h4 className="font-semibold text-[15px] mb-1">Shipped with Amazon</h4>
        <p className="text-sm">
          Tracking ID: <span className="text-gray-700">{trackingId}</span>
        </p>
        <button className="text-blue-600 text-xs font-medium mt-1">See all updates</button>
      </div>

      {/* Shipping Address */}
      <div className="px-4 py-3">
        <h4 className="font-semibold text-[15px] mb-1">Shipping Address</h4>
        {orderDetails ? (
          <p className="text-sm text-gray-800 leading-tight">
            {orderDetails.fullName} <br />
            {orderDetails.houseNumber}, {orderDetails.city} <br />
            {orderDetails.state} - {orderDetails.pincode} <br />
            {orderDetails.country} <br />
            Phone: {orderDetails.phone}
          </p>
        ) : (
          <p className="text-red-500 text-sm">No shipping address available</p>
        )}
      </div>

      <RelatedProducts />
    </div>
  );
};

// 🔵 Step Progress Component
const StepProgress = ({ steps, currentStep }) => {
  return (
    <div className="flex justify-between relative px-2 mt-4 mb-2">
      {steps.map((step, index) => {
        const isActive = index <= currentStep;
        const isCompleted = index < currentStep;

        return (
          <div key={index} className="flex-1 flex flex-col items-center relative z-10">
            <div
              className={`w-5 h-5 rounded-full flex items-center justify-center ${
                isActive ? "bg-blue-600 text-white" : "bg-gray-200"
              }`}
            >
              {isCompleted ? (
                <FaCheckCircle className="text-white text-[12px]" />
              ) : (
                <div
                  className={`w-2 h-2 rounded-full ${
                    isActive ? "bg-white" : "bg-gray-400"
                  }`}
                />
              )}
            </div>
            <span className={`text-xs mt-1 ${isActive ? "text-black font-medium" : "text-gray-500"}`}>
              {step}
            </span>

            {index < steps.length - 1 && (
              <div
                className="absolute top-2.5 left-1/2 w-full h-[2px] -z-10"
                style={{
                  background:
                    index < currentStep
                      ? "linear-gradient(to right, #2563eb 50%, #e5e7eb 50%)"
                      : "#e5e7eb",
                }}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ShippingDetails;
