import React from 'react';

const AmazonTopBanner = () => {
  return (
    <div className="bg-white p-4 w-full max-w-5xl mx-auto border border-gray-200 rounded-lg shadow-sm">
      {/* Filters */}
     <div className="flex overflow-x-auto gap-2 mb-4 pb-2">
  {['Max', 'Case', 'Tempered Glass', '256gb', '128gb', '512gb'].map((item, index) => (
    <button
      key={index}
      className="flex-shrink-0 px-3 py-1 text-sm border border-gray-300 rounded-lg mb-2 text-gray-700 hover:bg-gray-200"
    >
      {item}
    </button>
  ))}
</div>


      {/* iPhone 16 Title Section */}
      <div className="flex items-center gap-4 mb-4">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
          alt="Apple"
          className="w-8 h-8"
        />
        <div>
          <h1 className="text-xl font-semibold">iPhone 16</h1>
          <p className="text-sm text-gray-600">Built for Apple Intelligence.</p>
        </div>
      </div>

      {/* Product Thumbnails */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        {[
          {
            title: 'All models',
            image: 'https://m.media-amazon.com/images/I/712SuRmHG4L._FMavif_AC_SR170,180_PQ50_.jpg',
          },
          {
            title: 'iPhone 16 Pro',
            image: 'https://m.media-amazon.com/images/I/61PBLEFPoKL._FMavif_AC_SR170,180_PQ50_.jpg',
          },
          {
            title: 'iPhone Accessories',
            image: 'https://m.media-amazon.com/images/I/61AXS9mQr6L._FMavif_AC_SR170,180_PQ50_.jpg',
          },
        ].map((item, index) => (
          <div key={index} className="flex flex-col items-center">
            <img
              src={item.image}
              alt={item.title}
              className="w-28 h-28 object-contain"
            />
            <p className="mt-2 text-sm text-gray-700">{item.title}</p>
          </div>
        ))}
      </div>

      {/* Amazon Store Link + Sponsored */}
      <div className="flex items-center justify-between text-sm text-blue-600 mb-1">
        <a href="#" className="hover:underline">
          Shop the Apple India Store on Amazon
        </a>
        <span className="text-gray-400">Sponsored</span>
      </div>

      {/* Additional link */}
      <p className="text-xs text-blue-500 hover:underline cursor-pointer">
        Check each product page for other buying options.
      </p>
    </div>
  );
};

export default AmazonTopBanner;
