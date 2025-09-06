import React from "react";

const ProductComparison = () => {
  // Sample JSON data (would typically come from an API)
  const products = [
    {
      id: 1,
      name: "iPhone 16",
      price: "￥72,900.00",
      rating: 4.5,
      reviewCount: 1000,
      stars: 4.5,
      display: "6.1 in",
      chip: "A18",
      finish: "Aluminium",
      hasDynamicIsland: true,
      imageUrl: "https://m.media-amazon.com/images/G/31/img25/Wireless/Madhav/Feb/Apple/comp/AMZ_Family-Stripe_iPhone_16._CB549785789_.png" // Replace with actual image URL
    },
    {
      id: 2,
      name: "iPhone 16 Plus",
      price: "￥93,500.00",
      rating: 4.6,
      reviewCount: 436,
      stars: 4.6,
      display: "6.7 in",
      chip: "A18",
      finish: "Aluminium",
      hasDynamicIsland: true,
      imageUrl: "https://m.media-amazon.com/images/G/31/img25/Wireless/Madhav/Feb/Apple/comp/AMZ_Family-Stripe_iPhone_16._CB549785789_.png" // Replace with actual image URL
    },
    {
      id: 3,
      name: "iPhone",
      price: "-",
      rating: 4.4,
      reviewCount: 382,
      stars: 2.4, // Adjusted to match your ★★☆☆☆ rating
      display: "6.3 in",
      chip: "A18 Pro",
      finish: "Titanium",
      hasDynamicIsland: true,
      imageUrl: "https://m.media-amazon.com/images/G/31/img25/Wireless/Madhav/Feb/Apple/comp/AMZ_Family-Stripe_iPhone_16_pro._CB549785789_.png" // Replace with actual image URL
    }
  ];

  // Function to render star ratings
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

    return (
      <>
        {[...Array(fullStars)].map((_, i) => (
          <span key={`full-${i}`} className="text-yellow-500">★</span>
        ))}
        {hasHalfStar && <span className="text-yellow-500">☆</span>}
        {[...Array(emptyStars)].map((_, i) => (
          <span key={`empty-${i}`} className="text-yellow-500">☆</span>
        ))}
      </>
    );
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-sm">
      {/* Title */}
      <h1 className="text-2xl font-bold mb-6">Compare Apple iPhone products</h1>
      
      {/* Product Names with Images */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {products.map((product) => (
          <div key={product.id} className="text-center">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-32 h-32 object-contain mx-auto mb-2"
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://via.placeholder.com/128?text=iPhone";
              }}
            />
            <div className="font-semibold text-lg">{product.name}</div>
          </div>
        ))}
      </div>
      
      {/* Prices */}
      <div className="grid grid-cols-3 gap-4 mb-6 border-b pb-6">
        {products.map((product) => (
          <div key={`price-${product.id}`} className="text-gray-900">
            {product.price}
          </div>
        ))}
      </div>
      
      {/* Ratings */}
      <div className="grid grid-cols-3 gap-4 mb-6 border-b pb-6">
        {products.map((product) => (
          <div key={`rating-${product.id}`}>
            {renderStars(product.stars)} {product.rating}{" "}
            <span className="text-gray-500">({product.reviewCount})</span>
          </div>
        ))}
      </div>
      
      {/* Display */}
      <div className="grid grid-cols-3 gap-4 mb-6 border-b pb-6">
        <div>DISPLAY {products[0].display}</div>
        <div>{products[1].display}</div>
        <div>{products[2].display}</div>
      </div>
      
      {/* Chip */}
      <div className="grid grid-cols-3 gap-4 mb-6 border-b pb-6">
        <div>CHIP {products[0].chip}</div>
        <div>{products[1].chip}</div>
        <div>{products[2].chip}</div>
      </div>
      
      {/* Finish */}
      <div className="grid grid-cols-3 gap-4 mb-6 border-b pb-6">
        <div>FINISH {products[0].finish}</div>
        <div>{products[1].finish}</div>
        <div>{products[2].finish}</div>
      </div>
      
      {/* Dynamic Island */}
      <div className="grid grid-cols-3 gap-4 mb-6 border-b pb-6">
        <div>
          DYNAMIC ISLAND{" "}
          {products[0].hasDynamicIsland && (
            <span className="text-green-500">✓</span>
          )}
        </div>
        <div>
          {products[1].hasDynamicIsland && (
            <span className="text-green-500">✓</span>
          )}
        </div>
        <div>
          {products[2].hasDynamicIsland && (
            <span className="text-green-500">✓</span>
          )}
        </div>
      </div>
      
      {/* Camera Section */}
      <div className="flex justify-between items-center mt-6">
        <div className="font-semibold">CAMERA</div>
        <a href="#" className="text-blue-500 flex items-center">
          See more <span className="text-green-500 ml-1">✓</span>
        </a>
      </div>
    </div>
  );
};

export default ProductComparison;