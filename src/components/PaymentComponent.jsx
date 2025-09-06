
import React, { useState, useEffect } from 'react';
import imageData6 from '../utils/json/Section/imagecard6.json'
import ImageCard from './ImageCard';
import { useNavigate } from 'react-router-dom';
const PaymentComponent = ({
  cartItems,
  formData,

  orderDetails,

}) => {
  const navigate = useNavigate();
  const [showCardModal, setShowCardModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleContinue = () => {
    setIsProcessing(true);
    setProgress(0);
  };

  useEffect(() => {
    let interval;
    if (isProcessing) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsProcessing(false);
            setIsConfirmed(true);
            return 100;
          }
          return prev + 20; // 5 steps for 5 seconds (100/5=20)
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isProcessing]);

  if (isConfirmed) {
    return (
      <div className="w-full max-w-md mx-auto p-2 bg-white shadow-md rounded-md border text-sm font-sans">
        <div className="flex items-center gap-2 text-green-700 font-bold mb-2">
          <div className='mt-1'>

            <svg
              width="15"
              height="15"
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle cx="24" cy="24" r="24" fill="#4CAF50" />
              <path
                d="M16 24L22 30L34 18"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

            </svg>
          </div>


          <span className='mt-1'>Order placed, thank you!</span>
        </div>

        <p className="text-gray-800 mb-2">
          Confirmation will be sent to{" "}
          <span className="text-blue-600 underline cursor-pointer">
            Message Centre.
          </span>
        </p>

        <div className="border-t border-gray-300 my-3" />

        <div className="mb-3">
          <p className="text-[13px] font-medium">
            Shipping to {formData?.fullName}
            <span className="font-normal">, {formData?.address},</span>
          </p>
          <p className="text-[13px] text-gray-700">Phone number: {formData?.phone}</p>
        </div>

        {cartItems.map((item, index) => {
          // 2–4 din aage ki random date
          // const daysToAdd = Math.floor(Math.random() * 3) + 2; // Random between 2 and 4
          // const futureDate = new Date();
          // futureDate.setDate(futureDate.getDate() + daysToAdd);
          // const options = { weekday: 'long', day: 'numeric', month: 'long' };
          // const formattedDate = futureDate.toLocaleDateString('en-US', options);
  // 📅 Fixed: 4th day from today
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 4); // Always 4th day
  const options = { weekday: 'long', day: 'numeric', month: 'long' };
  const formattedDate = futureDate.toLocaleDateString('en-US', options);
          // Image source preference
          const imageSrc = item?.info?.image || (item?.info?.images[0]);

          return (
            <div key={item.id || index} className="space-y-3 mb-3">
              <div className="flex items-center justify-between">
                <div>
                  {/* <div className="text-[14px] font-medium text-gray-900">{item?.info?.name}</div> */}
   <div className="text-[14px] font-medium text-gray-900">
  {item?.info?.name?.split(' ').slice(0, 4).join(' ')}
</div>

                  <div className="text-[13px] text-gray-700">{formattedDate}</div>
                </div>
                <img
                  src={imageSrc}
                  alt={item.name}
                  className="w-12 h-12 object-contain"
                />
              </div>
            </div>
          );
        })}


        <div className="text-blue-600 underline text-[13px] cursor-pointer mb-3 border-b ">
          Review or edit your recent orders
        </div>

        <p className="text-[13px] mb-1">You've won a scratch card <span className="text-blue-600 underline cursor-pointer">View your reward</span></p>
        <div className='mb-5'>
          <img src='https://m.media-amazon.com/images/I/918yV6GiWDL.gif' />
        </div>
        <div className='mt-3'>
          <img src='https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/4452d876-72d0-46fc-889e-6931daf88f15.jpg' />
        </div>
           <div className="text-center mt-6">
      
        </div>
        <div className="text-center mt-3">
          <button
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-2 px-6 w-full rounded-full"
            onClick={() => setIsConfirmed(false)}
          >
            Continue Shopping
          </button>
        </div>
        {/*  cards */}

        <div className="flex flex-wrap p-4">
          <span
            className="a-truncate-cut text-xl font-semibold"
            aria-hidden="true"
            style={{ height: "auto" }}

          >
            Related top picks for you
          </span>
          {imageData6.map((item, index) => (
            <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
              <ImageCard image={item.image} text={item.text} />
            </div>
          ))}
        </div>
        <div className="bg-blue-100 rounded-md p-3 text-[13px] mt-4">
          <div className="bg-blue-600 text-white px-2 py-1 rounded-t-md text-xs font-semibold inline-block mb-2">
            Limited Period offer
          </div>
          <div className="font-semibold text-black mb-1">
            Get Prime Shopping Edition
          </div>
          <div className="text-black text-sm mb-2">
            at <span className="line-through text-gray-600">₹499</span>{" "}
            <span className="text-red-600 font-bold">₹399/year</span>
          </div>
          <div className="flex gap-3 items-center text-xs text-gray-700">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" /></svg>
              FREE Same & 1-day delivery
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4 text-orange-500" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" /></svg>
              Up to 10% off with Prime offers
            </span>
          </div>
        </div>


      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto p-4 bg-white shadow-md rounded-md border">
      {/* Delivery Section */}
      <div className="mb-4">
        <h3 className="text-sm font-semibold">Delivering to {formData?.fullName}</h3>
        <p className="text-sm text-gray-700">
          {formData?.address}, {formData?.city}, {formData?.state}, {formData?.pincode}, India
        </p>
        <a href="#" className="text-blue-600 text-sm font-medium hover:underline">Change delivery address</a>
      </div>

      {/* Continue Button */}
      <button
        className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-full w-full text-center"
      >
        Continue
      </button>

      {/* Processing Overlay */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
          <div className="bg-white rounded-md shadow-lg w-[95%] max-w-md p-6">
            <h3 className="text-lg font-semibold mb-4 text-center">Processing your payment</h3>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
              <div
                className="bg-yellow-400 h-2.5 rounded-full"
                style={{ width: `${progress}%`, transition: 'width 1s ease-in-out' }}
              ></div>
            </div>
            <p className="text-sm text-center text-gray-600">
              Please wait while we process your payment. Do not refresh or close this page.
            </p>
          </div>
        </div>
      )}

      {/* Rest of your payment component code remains the same */}
      {/* Payment Method Title */}
      <h2 className="text-2xl font-semibold my-4">Select a payment method</h2>

      {/* Promo Offer */}
      <div className="bg-green-100 text-green-800 text-sm p-2 rounded mb-4 border border-green-200">
        Save up to ₹3,049 with offers. <a href="#" className="font-semibold underline">Apply now</a>
      </div>

      {/* UPI Option */}
      <div className="border rounded-md p-3 mb-4 flex items-start justify-between cursor-pointer">
        <div className="flex items-start space-x-3">
          <input type="radio" name="payment" className="mt-1 form-radio text-blue-600" />
          <div>
            <p className="font-medium text-sm">Pay by any UPI App</p>
            <p className="text-xs text-gray-600">Google Pay, PhonePe, Paytm and more</p>
          </div>
        </div>
        <img
          src="https://m.media-amazon.com/images/G/31/dynamicPSP/mobile/UPI_1x._CB599752485_.png"
          alt="UPI"
          className="h-5 ml-4"
        />
      </div>

      {/* CREDIT & DEBIT CARDS */}
      <div className="mb-4">
        <div
          className="border rounded-md p-3 flex items-center space-x-3 cursor-pointer"
          onClick={() => setShowCardModal(true)}
        >
          <div className="   flex items-center justify-center text-lg text-gray-600 font-semibold">+</div>
          <p className="text-sm font-medium text-blue-600">Add a new credit or debit card</p>
        </div>
      </div>

      {/* More Ways to Pay */}
      <div className="mb-4 space-y-3">
        {/* EMI */}
        <label className="flex items-center space-x-3 border rounded-md p-3 cursor-pointer">
          <input type="radio" name="payment" className="form-radio text-blue-600" />
          <span className="text-sm font-medium">EMI</span>
        </label>

        {/* Net Banking */}
        <label className="flex items-center space-x-3 border rounded-md p-3 cursor-pointer">
          <input type="radio" name="payment" className="form-radio text-blue-600" />
          <span className="text-sm font-medium">Net Banking</span>
        </label>

        {/* Cash on Delivery (disabled) */}
        <label className="flex items-center space-x-3 border rounded-md p-3 text-gray-400 cursor-not-allowed">
          <input type="radio" name="payment" disabled className="form-radio text-gray-400" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">Cash on Delivery/Pay on Delivery</span>
            <span className="text-xs">(Unavailable for this payment)</span>
          </div>
        </label>
      </div>

      {/* Gift Card */}
      <button className="w-full text-blue-600 font-medium  rounded-md py-2 hover:bg-gray-100 text-sm">
        Add Gift Card or Promo Code
      </button>

      {/* Add Card Modal */}
      {showCardModal && (
        <div className="fixed inset-0 z-50 bg-white  flex items-center justify-center">
          <div className="bg-white rounded-md  w-[95%] max-w-md p-4 relative " style={{ marginTop: "-7rem" }}>
            {/* Back Button */}
            <button
              onClick={() => setShowCardModal(false)}
              className="text-sm text-blue-600 mt-10"
            >
              ← Back
            </button>
            <h3 className="text-base font-semibold mb-4">Add a new credit or debit card</h3>
            <div className="flex items-start gap-2  bg-blue-100 p-2 border border-blue-300 rounded-md mb-2">
              <svg
                className="w-5 h-5 text-blue-600 mt-1.5 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M12 2a10 10 0 100 20 10 10 0 000-20z" />
              </svg>
              <h3 className="text-sm text-blue-800">
                Please ensure your card is enabled for online transactions.
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium mb-1">FullName</label>
                <input className="w-full border px-3 py-2 rounded text-sm" type="text" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Card number</label>
                <input className="w-full border px-3 py-2 rounded text-sm" type="text" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Expiry date</label>
                <div className="flex gap-4">
                  <select className="border border-gray-300 px-3 py-2 rounded-md text-sm w-full">
                    {Array.from({ length: 12 }, (_, i) => (
                      <option key={i + 1}>{String(i + 1).padStart(2, '0')}</option>
                    ))}
                  </select>
                  <select className="border border-gray-300 px-3 py-2 rounded-md text-sm w-full">
                    {Array.from({ length: 10 }, (_, i) => (
                      <option key={i}>{2025 + i}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="text-sm text-gray-700 mt-3">
                <p className="mb-3">
                  Please ensure that you enable your card for online payments from your bank's app.
                </p>
                <div className="flex flex-wrap gap-2">
                  <img src="https://img.icons8.com/color/48/visa.png" alt="Visa" className="h-6" />
                  <img src="https://img.icons8.com/color/48/mastercard.png" alt="Mastercard" className="h-6" />
                  <img src="https://img.icons8.com/color/48/rupay.png" alt="RuPay" className="h-6" />
                  <img src="https://img.icons8.com/color/48/discover.png" alt="Discover" className="h-6" />
                  <img src="https://img.icons8.com/color/48/maestro.png" alt="Maestro" className="h-6" />
                </div>
              </div>
              <div className="flex justify-end space-x-2 mt-4">
                {/* <button
                  className="border px-4 py-2 rounded hover:bg-gray-100 text-sm"
                  onClick={() => setShowCardModal(false)}
                >
                  Cancel
                </button> */}
                {/* Continue Button */}
                <button
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-full w-full text-center"
                  onClick={handleContinue}
                >
                  {isProcessing ? 'Processing...' : 'Complete Payment'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PaymentComponent;