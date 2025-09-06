
import { useState , useEffect } from "react";
import { db } from "../firebase";
import { ref, push } from "firebase/database";
import { useDispatch , useSelector} from 'react-redux';
 import { setOrderDetails } from '../utils/orderSlice';
const UserAddressForm = ({ onSubmit, onBack, initialValues }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState(
    initialValues || {
      fullName: "",
      phone: "",
      pincode: "",
      city: "",
      state: "",
      houseNumber: "",
      address: "",
country:""
    }
  );
  const [productNames, setProductNames] = useState([]); // ✅ separate state
  const cartItems = useSelector((store) => store.cart.items); // ✅ get cart items

  useEffect(() => {
    const names = cartItems
      ?.map((item) => item?.info?.name)
      .filter(Boolean); // filter out null/undefined
    setProductNames(names);
  }, [cartItems]); // ✅ runs when cartItems change

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
            // ✅ Combine formData and productNames into one object
      const dataToSave = {
        ...formData,
        productNames,
      };
      const addressRef = ref(db, "addresses");
      await push(addressRef, dataToSave); // ✅ Save to Firebase
      onSubmit(dataToSave); // ✅ Move to next step
      dispatch(setOrderDetails(dataToSave)); // save to Redux store
    } catch (error) {
      console.error("Error saving address:", error);
      alert("Failed to save address.");
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h2 className="text-gray-800 mb-6">Add Delivery Address</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {["fullName", "phone", "pincode", "city", "state", "country","houseNumber", "address" ].map((field, i) => (
            <div key={i} className={field === "address" ? "md:col-span-2" : ""}>
              <input
                type="text"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                placeholder={field
                  .replace(/([A-Z])/g, " $1")
                  .replace(/^./, (str) => str.toUpperCase())}
                required
              />
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <button
            type="submit"
            className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-full w-full text-center"
          >
            Save Address
          </button>
        </div>
      </form>
    </div>
  );
};

export default UserAddressForm;
