import React from "react";

const products = [
  {
    image: "https://images.openai.com/thumbnails/e2cae685bdd74749a9448f9399e42b87.webp",
    title: "Apple AirPods Pro (2nd Gen, USB‑C)",
    rating: 4.6,
    reviews: "12,000+ ratings",
    price: "₹24,900",
    prime: false,
  },
  {
    image: "https://images.openai.com/thumbnails/9dd3f819a0797be54c89fc36235bb53d.webp",
    title: "Bacca Bucci Perform Lace Up Running Shoes",
    rating: 4.2,
    reviews: "3,800+ ratings",
    price: "₹1,499",
    prime: false,
  },
  {
    image: "https://m.media-amazon.com/images/I/61l9ppRIiqL._SX679_.jpg",
    title: "Apple iPhone 13 Pro Max (256 GB) - Silver",
    rating: 4.4,
    reviews: "14,000+ ratings",
    price: "₹1,39,900",
    prime: false,
  },
];

const RelatedProducts = () => {
  return (
    <div className="max-w-md mx-auto font-sans text-sm bg-white">

      {/* Order Info */}
      <div className="px-4 py-3 border-b">
        <h3 className="font-semibold mb-2">Order Info</h3>
        <div className="flex justify-between items-center">
          <p className="text-sm text-blue-600 font-medium">View order details</p>
          <span className="text-xl text-gray-400">{">"}</span>
        </div>
      </div>

      {/* Related Products */}
      <div className="px-4 py-3">
        <h3 className="font-semibold text-[15px] mb-1">Products related to items in your shipment</h3>
        <p className="text-xs text-gray-500 mb-3">Sponsored</p>

        {products.map((product, index) => (
          <div key={index} className="flex gap-3 mb-4">
            <img
              src={product.image}
              alt={product.title}
              className="w-20 h-20 object-contain"
            />
            <div className="flex-1">
              <p className="text-sm leading-tight font-medium text-gray-800 line-clamp-2">
                {product.title}
              </p>
              {product.rating && (
                <div className="flex items-center mt-1 space-x-1">
                  <div className="flex space-x-[1px] text-yellow-400 text-sm">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i}>
                        {i < product.rating ? "★" : "☆"}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs text-gray-600">{product.reviews}</span>
                </div>
              )}
              {product.price && (
                <div className="text-base font-semibold mt-1">{product.price}</div>
              )}
              {product.prime && (
                <img
                  src="https://m.media-amazon.com/images/G/01/prime/svg/logo-prime.svg"
                  alt="Prime"
                  className="w-12 mt-1"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RelatedProducts;
