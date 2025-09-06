
import { useState } from "react";
import UserAddressForm from "./UserAddressForm";
import PaymentComponent from "./PaymentComponent";
import { useSelector } from "react-redux";
// import { useDispatch } from 'react-redux';
// import { setOrderDetails } from '../utils/orderSlice';
const Checkout = ({ cartItems, isCheckout , onBackToCart  }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({});
  const [orderDetails, setOrderDetails] = useState(null);
  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);
 
  // const dispatch = useDispatch();
  const handleFormSubmit = (data) => {
    console.log('data', data)
    setFormData(data);
    nextStep();
  };
  
  // const handleOrderConfirm = (details) => {
  //   setOrderDetails(details);
  //   nextStep();
  // };

  // const handleOrderConfirm = (details) => {
  //   console.log("details001", details);
  //   setOrderDetails(details); // local state if still needed
  //   dispatch(setOrderDetails(details)); // save to Redux store
  //   nextStep();
  // };
  const buyNowProduct = useSelector((store) => store.cart.buyProduct);
  const itemsToRender = isCheckout ? cartItems : [buyNowProduct];

  const calculateTotal = () => {
    const total = itemsToRender?.reduce((total, item) => {
      const priceString = item?.info?.discountPrice?.replace(/[^\d.]/g, '');
      const price = parseFloat(priceString) || 0;
      return total + price;
    }, 0);
    return total;
  };


  return (
    <div className="container max-w-4xl ">

      {/* Step Content */}
      {step === 1 && (
        <UserAddressForm
          onSubmit={handleFormSubmit}
          onBack={onBackToCart}
            formData={formData}
          initialValues={formData}
        />
      )}
      {step === 2 && (
        <PaymentComponent
          formData={formData}
          cartItems={itemsToRender}
          // onConfirm={handleOrderConfirm}
          onBack={prevStep}
          totalAmount={calculateTotal()}
          orderDetails={orderDetails}
         
        />
      )}
  
    </div>
  );
};

export default Checkout;
