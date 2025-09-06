
import { useDispatch, useSelector } from "react-redux";
import { clearCart, removeItem } from "../utils/cartSlice";
import { useState } from "react";
import Checkout from "./Checkout";
import EmptyCart from "./EmptyCart";
import { FaTrashAlt } from "react-icons/fa";
import SavedForLater from "./SavedForLater";
import SimmilarProduct2 from "./SimmilarProduct2";
import products1 from '../utils/json/ProductsData/SimmilarProduct2.json'
import products2 from '../utils/json/ProductsData/SimmilarProduct3.json'
const Cart = () => {
  const cartItems = useSelector((store) => store.cart.items);
  const dispatch = useDispatch();
  const [isCheckout, setIsCheckout] = useState(false);

  const clearAllCart = () => dispatch(clearCart());
  const handleRemoveItem = (itemId) => dispatch(removeItem(itemId));

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item?.info?.discountPrice?.replace(/[^\d.]/g, "")) || 0;
      return total + price;
    }, 0);
  };

  if (isCheckout) {
    return (
      <Checkout
        cartItems={cartItems}
        isCheckout={isCheckout}
        onBackToCart={() => setIsCheckout(false)}
      />
    );
  }

  if (!cartItems || cartItems.length === 0) {
    return <EmptyCart />;
  }

  const subtotal = calculateTotal();
  const delivery = 40;
  const promo = -40;
  const totalWithDelivery = subtotal + delivery + promo;

  return (
    <div className="max-w-xl mx-auto bg-white font-sans p-2 text-[14px]">
        <div className="flex text-black text-sm  mb-2 border-b pb-2 mt-1">

           <p className="hover:underline ">Cart</p>
           <p className="hover:underline px-4 ">Lists</p>
           <p className="hover:underline  ">Buy Again</p>

         </div>
      {/* Subtotal Card */}
      <div className="border-b pb-3">
        {/* <div className="text-xl font-semibold">
          Subtotal{" "}
          <span className="text-[24px] font-bold text-black">₹{subtotal.toFixed(2)}</span>
        </div> */}
        <div className="text-xl font-semibold">
          Subtotal{" "}
          <span className="text-[24px] font-bold text-black">
            ₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
          </span>
        </div>
        <div className="mt-2">
           <div className="relative mt-3 mb-2">
          <div className="w-[90%] h-3 bg-gray-200 rounded-full overflow-hidden">
             <div className="h-full bg-green-600 w-full"></div> {/* Full bar, 100% filled */}
           </div>
           <span className="absolute right-0 top-[-4px] text-sm font-semibold text-gray-700">₹499</span>
         </div>
          <div className="mt-2 text-green-700 text-sm">
            <span className="font-bold">✓ Your order is eligible for FREE Delivery.</span>{" "}
            Choose <a href="#" className="text-blue-600 underline">FREE Delivery</a> option at checkout.
          </div>
        </div>
        <button
          onClick={() => setIsCheckout(true)}
          className="w-full mt-4 py-2 bg-yellow-400 hover:bg-yellow-300 text-black font-medium text-sm rounded-full"
        >
          Proceed to Buy ({cartItems.length} item{cartItems.length > 1 ? "s" : ""})
        </button>
      </div>

      {/* Deselect All */}
      <div
        className="text-blue-600 font-medium text-sm underline mt-4 cursor-pointer"
        onClick={clearAllCart}
      >
        Deselect all items
      </div>

      {/* Cart Items */}
      {cartItems.map((item) => (
        <div key={item.info.id} className="border-b py-4 flex gap-4">
          {/* Image & Quantity */}
          <div className="w-[100px] text-center">
            <img src={item.info.images[0]} alt={item.info.name} className="w-full h-[112px] object-contain" />
            <div className="mt-2 flex items-center justify-between border border-gray-300 rounded-full px-2 py-1 text-sm">
              <FaTrashAlt className="text-yellow-500" />
              <span className="font-semibold">1</span>
              <span className="font-bold">+</span>
            </div>
            <button className="mt-2 text-xs text-blue-700 border border-gray-300 rounded-full px-2 py-1 hover:shadow-sm">See more like this</button>
          </div>

          {/* Details */}
          <div className="flex-1 text-sm">
            <div className="font-medium text-black">{item.info.name}</div>
            <div className="text-red-700 font-semibold mt-1">Limited time deal</div>
            <div className="flex items-center mt-1">
              <span className="bg-red-600 text-white text-xs px-1 py-[1px] rounded-sm mr-2">-71%</span>
              <span className="text-lg font-bold text-black">₹{item.info.discountPrice}</span>
            </div>
            {item.info.originalPrice && (
              <div className="text-gray-500 line-through text-sm">
                M.R.P.: ₹{item.info.originalPrice}
              </div>
            )}
            <div className="text-green-700 text-sm mt-1">Eligible for FREE Shipping</div>
            <div className="text-blue-600 text-xs mt-1 underline">In stock</div>
            <div className="text-blue-600 text-xs mt-1 underline">
              10 days Return & Exchange
            </div>
            <div className="text-xs text-gray-600 mt-2">
              Up to 5% back with Amazon Pay ICICI card <span className="text-blue-600 underline">Terms</span>
            </div>
            <div className="flex gap-2 mt-2">
              <button
                onClick={() => handleRemoveItem(item.info.id)}
                className="px-3 py-1 text-sm border border-gray-300 rounded-full bg-gray-100 hover:bg-gray-200"
              >
                Delete
              </button>
              <button className="px-3 py-1 text-sm border border-gray-300 rounded-full bg-gray-100 hover:bg-gray-200">
                Save for later
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Summary */}
      <div className="mt-6 text-sm text-black border-t pt-4">
        <div className="flex justify-between mb-1">
          <span>Items:</span>
          <span>₹{subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>Delivery:</span>
          <span>₹{delivery.toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-1">
          <span>Total:</span>
          <span>₹{(subtotal + delivery).toFixed(2)}</span>
        </div>
        <div className="flex justify-between mb-1 text-green-700">
          <span>Promotion Applied:</span>
          <span>₹{promo}</span>
        </div>
        <hr className="my-2" />
        <div className="flex justify-between text-base font-bold">
          <span>Order Total:</span>
          <span>₹{totalWithDelivery.toFixed(2)}</span>
        </div>
      </div>
        <div className="mt-2">
          <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/096a1f7a-922e-4460-9d07-d58fc8264d88.jpg" alt="" />
        </div>
          {/* Icons Row */}
      <div className="flex justify-around border-b pb-3 mb-3 text-center text-xs text-gray-600 mt-2">
        <div className="flex flex-col items-center">
          <img src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/Secure-payment._CB650126890_.png" alt="Secure" className="w-12 mb-1" />
          <span className="text-blue-600">Secure Payment</span>
        </div>
        <div className="flex flex-col items-center">
          <img src="https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarm/icon-amazon-delivered._CB562550117_.png" alt="Delivered" className="w-12 mb-1" />
          <span className="text-blue-600">Amazon Delivered</span>
        </div>
      </div>
        <SavedForLater/>
        <SimmilarProduct2 products={products1} />
         <SimmilarProduct2 products={products2}/>
    </div>
    
  );
};

export default Cart;
