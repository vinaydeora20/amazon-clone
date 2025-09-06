import React from "react";

const CategoryFooter = () => {
  // Data with image URLs matching your screenshot
  const data = {
    links: ["See more reviews", "Write a review"],
    brandsTitle: "Brands in this category on Amazon",
    sponsoredText: "Sponsored",
    brands: [
      {
        name: "Lenovo",
        description: "Think Laptop for Business &",
        additional: "Office Work and Comfort",
        cta: "Shop Thinkpad",
        image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/590bcc7b-5610-43af-a954-c558f5a5453f._CR0,0,3401,1780_FMavif_AC_SX414_PQ50_.jpg" // Lenovo Thinkpad image
      },
      {
        name: "Lenovo",
        cta: "Shop Lenovo",
        image: "https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/7e10c6e3-10f6-4af6-bc46-43faa487d6ed._CR0,0,1200,628_FMavif_AC_SX414_PQ50_.png" // Lenovo logo image
      }
    ],
    breadcrumbs: [
      "You are here",
      "Computers & Accessories",
      "Laptops",
      "Traditional Laptops"
    ],
    intelBadge: "intel"
  };

  return (
    <div className="max-w-4xl mx-auto p-4 font-sans bg-white">
      {/* Top Links */}
      <div className="flex space-x-4 mb-6">
        {data.links.map((link, index) => (
          <a 
            key={index}
            href="#"
            className="text-[13px] text-[#0066c0] hover:text-[#c45500] hover:underline"
          >
            {link}
          </a>
        ))}
      </div>

      {/* Brands Section */}
      <div className="mb-6">
        <h3 className="text-[17px] font-bold text-[#0f1111] mb-2">
          {data.brandsTitle}
        </h3>
        <span className="text-[12px] text-[#565959]">{data.sponsoredText}</span>

        {/* Brand Cards with Images */}
        <div className="grid grid-cols-2 gap-4 mt-3">
          {data.brands.map((brand, index) => (
            <div key={index} className="border border-gray-200 p-3 rounded-sm">
              {/* Brand Image - Now at the top */}
              <div className="w-full h-32 mb-3 flex items-center justify-center">
                <img 
                  src={brand.image} 
                  alt={brand.name}
                  className="max-w-full max-h-full object-contain"
                  onError={(e) => {
                    e.target.onerror = null; 
                    e.target.src = "https://via.placeholder.com/80?text=Brand";
                  }}
                />
              </div>
              
              {/* Brand Text - Now below the image */}
              <div className="text-center">
                <h4 className="text-[16px] font-bold text-[#0f1111]">{brand.name}</h4>
                {brand.description && (
                  <p className="text-[14px] text-[#0f1111] mt-1">{brand.description}</p>
                )}
                {brand.additional && (
                  <p className="text-[14px] text-[#0f1111]">{brand.additional}</p>
                )}
                <a 
                  href="#" 
                  className="inline-block mt-2 text-[13px] text-[#0066c0] hover:text-[#c45500] hover:underline"
                >
                  {brand.cta}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Breadcrumbs */}
      <div className="text-[12px] text-[#565959] mb-2">
        {data.breadcrumbs.map((item, index) => (
          <span key={index}>
            {item}
            {index < data.breadcrumbs.length - 1 && (
              <span className="mx-1">›</span>
            )}
          </span>
        ))}
      </div>

      {/* Intel Badge */}
      <div className="text-[12px] text-[#565959]">
        {data.intelBadge}
      </div>
    </div>
  );
};

export default CategoryFooter;