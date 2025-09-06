import React from "react";

const FrequentlyBoughtTogether = () => {
  const data = {
    title: "Frequently bought together",
    products: [
      {
        id: 1,
        image: "https://images-eu.ssl-images-amazon.com/images/I/61iSZ61xAgL._AC_UL210_SR210,210_.jpg",
        alt: "Product 1",
      },
      {
        id: 2,
        image: "https://images-eu.ssl-images-amazon.com/images/I/61AQP4tYRwL._AC_UL210_SR210,210_.jpg",
        alt: "Product 2",
      },
      {
        id: 3,
        image: "https://images-eu.ssl-images-amazon.com/images/I/612VFCD+bZL._AC_UL210_SR210,210_.jpg",
        alt: "Product 3",
      },
    ],
    totalPrice: "₹1,36,938.00",
    buttonText: "Add all three to Cart",
  };

  return (
    <div className="border border-[#DDD] rounded-[4px] p-[14px] bg-white">
      {/* Header */}
      <h3 className="text-[18px] leading-[24px] font-bold text-[#0F1111] mb-[12px]">
        {data.title}
      </h3>

      {/* Products Row */}
      <div className="flex items-center mb-[12px]">
        {data.products.map((product, index) => (
          <React.Fragment key={product.id}>
            <div className="w-[64px] h-[64px] border border-[#DDD] p-[4px] mr-[16px]">
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-full object-contain"
              />
            </div>

            {/* Plus icon between items (but not after the last item) */}
            {index < data.products.length - 1 && (
              <div className="w-[20px] h-[20px] mx-[8px] flex items-center justify-center">
                <svg
                  viewBox="0 0 24 24"
                  className="w-[16px] h-[16px] text-[#565959]"
                  aria-hidden="true"
                >
                  <path
                    fill="currentColor"
                    d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"
                  />
                </svg>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Price Row */}
    
      {/* Button */}
    <button className="w-full border rounded-full py-[8px] text-[13px] leading-[19px] text-[#0F1111] font-medium hover:bg-[#F7CA00] flex flex-col items-center justify-center">
  <div className="flex items-baseline justify-center">
    <span className="text-[14px] leading-[20px] text-[#0F1111] mr-[4px]">
      Buy all {data.products.length}:
    </span>
    <span className="text-[14px] leading-[20px] font-bold text-[#0F1111]">
      {data.totalPrice}
    </span>
  </div>
</button>

    </div>
  );
};

export default FrequentlyBoughtTogether;
