
import React from "react";

const ProductDetails = ({ product }) => {
  return (
    <div className="p-6 bg-white shadow-md rounded-lg ">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Product Details</h2>

      {/* Product Specifications */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-gray-700 mb-3">Specifications</h3>
        <ul className="list-none space-y-3">
          <li>
            <span className="font-medium">Display: </span> {product.display || "6.7 inches Super Retina XDR"}
          </li>
          <li>
            <span className="font-medium">Battery: </span> {product.battery || "4000mAh"}
          </li>
          <li>
            <span className="font-medium">Camera: </span> {product.camera || "12 MP"}
          </li>
          <li>
            <span className="font-medium">Processor: </span> {product.processor || "A15 Bionic Chip"}
          </li>
          <li>
            <span className="font-medium">Storage: </span> {product.storage || "128 GB / 256 GB / 512 GB"}
          </li>
        </ul>
      </div>

    

    </div>
  );
};

export default ProductDetails;
