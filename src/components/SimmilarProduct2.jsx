import React from 'react';

const SimmilarProduct2 = ({products}) => {
  // Sample JSON data for products
  

  return (
    <div className="w-full max-w-[400px] mx-auto  font-sans bg-white my-2 p-2">
      {/* Green Promotion Banner */}
      <div className=" ">
        <h2 className="text-[#000000] font-bold leading-snug">
            
          Save up to ₹120 with Eco-Friendly<br />
          Grouped Delivery. Shop now!
        </h2>
        <ul className="mt-[6px] ">
          <p className="text-[#2d2d2d] text-xs ">30 back for every additional item. Learn more</p>
        </ul>
      </div>

      {/* Products Horizontal Slider */}
      <div className="mb-6 overflow-x-auto">
        <div className="flex space-x-4 pb-2" style={{ minWidth: 'max-content' }}>
          {products.map((product) => (
            <div key={product.id} className="flex-shrink-0 w-[180px] rounded-lg p-3">
              {/* Product Image */}
              <div className="h-[120px] bg-gray-100 rounded-md mb-2 flex items-center justify-center overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name.split('\n')[0]} 
                  className="object-contain w-full h-full"
                />
              </div>
              
              {/* Product Details */}
              <h3 className="text-[13px] font-medium text-gray-900 leading-[1.3] whitespace-pre-line">
                {product.name}
              </h3>
              <div className="flex items-center mt-[5px]">
                <span className="text-[#fbbf24] text-[14px]">{product.rating}</span>
                <span className="text-[11px] text-gray-500 ml-[5px]">{product.reviews.toLocaleString()}</span>
              </div>
              <p className="text-[15px] font-bold mt-[3px] text-gray-900">{product.price}</p>
              {product.stockStatus && (
                <p className="text-[11px] text-[#dc2626] mt-[3px] leading-none">{product.stockStatus}</p>
              )}
              <button className="bg-[#facc15] py-2 px-6 hover:bg-[#eab308] text-gray-900 rounded-full text-[13px] mt-2 font-medium leading-none w-full">
                {product.buttonText}
              </button>
            </div>
          ))}
        </div>
      </div>

      
    </div>
  );
};

export default SimmilarProduct2;