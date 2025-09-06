
import "./App.css";
import Navbar from "./components/Navbar";
import Body from "./components/Body";
import { Routes, Route } from "react-router-dom";
import { Provider } from "react-redux"; 
import store from "./utils/store";
import Cart from "./components/cart";
import ProductInfo from "./components/ProductInfo";
import Checkout from "./components/Checkout";
import { ToastContainer } from "react-toastify";
import Footer2 from "../src/components/Footer2";
import SuggestedProducts from "./components/SuggestedProducts";
import OrderdItem from "./components/OrderdItem.jsx";
import OrderDetails from "./components/OrderDetails";
import YourOrders from "./components/YourOrders.jsx";
import ShippingDetails from "./components/ShippingDetails.jsx";




const App = () => {


  return (
    <div>
      <Provider store={store}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Body />} />
          {/* <Route path="/about" element={<About />} /> */}
          <Route path="/home" element={<Body />} />
          {/* <Route path="/contact" element={<Contact />} /> */}
          {/* <Route path="/instamart" element={<Instamart />} /> */}
          <Route path="/product/:mobId" element={<ProductInfo />} />
<Route path="/suggested-products/:id" element={<SuggestedProducts />} />
<Route path="/suggested-products/:id" element={<OrderdItem />} />
   <Route path="/order-details" element={<OrderDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
           <Route path="/orders" element={<YourOrders />} />
                      <Route path="/Shipping/:id" element={<ShippingDetails />} />

        </Routes>
        <ToastContainer position="bottom-center" autoClose={2000} />
        
        {/* WhatsApp floating button with Tailwind */}
        
        <Footer2 />
      </Provider>
    </div>
  );
};

export default App;
