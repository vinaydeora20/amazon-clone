import React, { useState } from 'react';



const ProductVariantSlider = (items ) => {
  const [selectedColor, setSelectedColor] = useState('Dry Ice');
  const [selectedSize, setSelectedSize] = useState('8GB+256GB');
  // Optional chaining to avoid runtime errors

  const sizeOptions = items?.product?.info?.sizeOptions ;

  // Create color options dynamically using items.items[0].original
  const colorOptions = [
    {
      name: 'Dry Ice',
      image: items.items?.[0]?.original || 'https://via.placeholder.com/150'
    },
    // Add more if needed
    // {
    //   name: 'Phantom Gray',
    //   image: items.items?.[1]?.original || 'https://via.placeholder.com/150'
    // }
  ];
  return (
    <div className="max-w-md mx-auto p-4 space-y-6 text-sm">
      {/* Colour Section */}
      <div>
        <h4 className="font-medium mb-2">
          Colour: <span className="text-gray-900 font-semibold">{selectedColor}</span>
        </h4>
        <div className="flex gap-3 overflow-x-auto">
          {colorOptions.map((color) => (
            <div
              key={color.name}
              onClick={() => setSelectedColor(color.name)}
              className={`min-w-[110px] border rounded-md p-2 cursor-pointer text-center ${
                selectedColor === color.name
                  ? 'border-blue-600'
                  : 'border-gray-300'
              }`}
            >
              <img
                src={color.image}
                alt={color.name}
                className="w-full h-[80px] object-contain mb-1"
              />
              {/* <p className="text-xs font-medium">{color.name}</p> */}
            </div>
          ))}
        </div>
      </div>

      {/* Size Section */}
    {sizeOptions &&(  <div>
        <h4 className="font-medium mb-2">
          Size: <span className="text-gray-900 font-semibold">{selectedSize}</span>
        </h4>
        <div className="flex gap-3 overflow-x-auto">
          {sizeOptions.map((size) => (
            <div
              key={size.label}
              onClick={() => setSelectedSize(size.label)}
              className={`min-w-[140px] border rounded-md p-3 cursor-pointer ${
                selectedSize === size.label
                  ? 'border-blue-600'
                  : 'border-gray-300'
              }`}
            >
              <div className="text-sm font-semibold mb-1">{size.label}</div>
              <div className="text-black font-bold text-base">
                ₹{size.price.toLocaleString()}
                {/* <span className="line-through text-gray-500 text-sm ml-1">
                  ₹{size.originalPrice.toLocaleString()}
                </span> */}
              </div>
              <div className="text-green-600 text-xs font-medium mt-1">{size.stock}</div>
            </div>
          ))}
        </div>
      </div>)}
    </div>
  );
};

export default ProductVariantSlider;
