import React from "react";

const ShopWithConfidence = () => {
  const iconItems = [
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/returnable._CB544881141_.svg',
      alt: 'Returns Policy',
      text: '7 days Service Centre Replacement',
    },
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/free_delivery._CB544881141_.svg',
      alt: 'Free Delivery',
      text: 'Free Delivery',
    },
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/warranty._CB544881141_.svg',
      alt: 'Warranty',
      text: '1 Year Warranty',
    },
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/pod._CB544881141_.svg',
      alt: 'Pay on Delivery',
      text: 'Pay on Delivery',
    },
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/top_brand._CB544881141_.svg',
      alt: 'Top Brand',
      text: 'Top Brand',
    },
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/setup._CB544881141_.svg',
      alt: 'Installation available',
      text: 'Installation available',
    },
    {
      src: 'https://m.media-amazon.com/images/G/31/A2I-Convert/mobile/IconFarmCX2/amazon_delivered._CB544882626_.svg',
      alt: 'Amazon Delivered',
      text: 'Amazon Delivered',
    },
  ];

  return (
    <>
     <div className="text-[13px] leading-[18px] text-[#111] font-sans w-full px-4 pt-2">
      {/* Ships from */}
      <div className="mb-[4px] flex justify-between">
        <span className="text-[#555]">Ships from</span>
        <span className="font-bold">Amazon</span>
      </div>

      {/* Sold by */}
      <div className="mb-[8px] flex justify-between">
        <span className="text-[#555]">Sold by</span>
        <a href="#" className="text-[#007185] no-underline hover:underline">
          Clicktech Retail Private Ltd
        </a>
      </div>

      {/* Gift Checkbox */}
      <div className="flex items-start mb-[8px]">
        <input type="checkbox" className="mt-[2px] mr-[6px]" />
        <label>
          <span className="font-bold">Send as a gift.</span> Include custom message
        </label>
      </div>

      {/* Add to Wish List */}
      <div>
        <a href="#" className="text-[#007185] no-underline hover:underline">
          Add to Wish List
        </a>
      </div>
    </div>
    <div className="border border-gray-200 rounded-md bg-white p-4 mt-3">
      {/* Header - Exact Amazon styling */}
      <h2 className="text-lg font-bold text-gray-900 mb-3 leading-5">
        Shop with Confidence
      </h2>
      
      {/* Icons Grid - Amazon exact layout */}
      <div className="grid grid-cols-2 gap-y-3 gap-x-4">
        {iconItems.map((item, index) => (
          <div key={index} className="flex items-start">
            {/* Icon - Amazon exact size and spacing */}
            <img
              src={item.src}
              alt={item.alt}
              className="w-5 h-5 mt-0.5 mr-2 flex-shrink-0"
            />
            {/* Text - Amazon exact styling */}
            <span className="text-sm font-normal text-[#007185] leading-4">
              {item.text}
            </span>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default ShopWithConfidence;