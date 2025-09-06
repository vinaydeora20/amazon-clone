import React from "react";

const savedItems = [
  {
    id: 1,
    title: "iVOOMi 22\" (54.6 cm) Ultra Slim Flat FHD Monitor for PC...",
    img: "https://m.media-amazon.com/images/I/716qvJSNxbL._SL1500_.jpg",
    status: "Currently unavailable.",
    actions: ["See similar items", "Delete"],
    inStock: false,
  },
  {
    id: 2,
    title: "AUGEN By Visions India Retro Vintage Square Abstract Unisex...",
    img: "https://m.media-amazon.com/images/I/71DFol2sNKL._SX679_.jpg",
    price: "₹444.00",
    status: "In stock",
    returnText: "10 days Return & Exchange",
    actions: ["Delete", "Compare", "Move to cart"],
    inStock: true,
  },
    {
    id: 3,
    title: "iVOOMi 22\" (54.6 cm) Ultra Slim Flat FHD Monitor for PC...",
    img: "https://m.media-amazon.com/images/I/41-mIUstsvL._AC_SL1500_.jpg",
    status: "Currently unavailable.",
    actions: ["See similar items", "Delete"],
    inStock: false,
  },
  {
    id: 4,
    title: "AUGEN By Visions India Retro Vintage Square Abstract Unisex...",
    img: "https://m.media-amazon.com/images/I/71qxp4XJeXL._AC_SL1500_.jpg",
    price: "₹444.00",
    status: "In stock",
    returnText: "10 days Return & Exchange",
    actions: ["Delete", "Compare", "Move to cart"],
    inStock: true,
  },
];

const SavedForLater = () => {
  return (
    <div className="max-w-xl mx-auto p-4 bg-white text-sm font-sans">
    

      {/* Title */}
      <div className="text-base font-medium mb-2">
        Saved for later <span className="text-gray-600">(21 items)</span>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2 mb-2">
        {["Monitors (5)", "Men's sunglasses (3)", "Smartphones & bas...", "Home cinema, TV &..."].map((cat, idx) => (
          <div key={idx} className="border px-3 py-1 rounded-full text-xs text-gray-800 bg-gray-100">
            {cat}
          </div>
        ))}
      </div>
      <div className="text-blue-700 text-xs cursor-pointer mb-4">See more categories ▼</div>

      {/* Saved Items */}
      {savedItems.map((item) => (
        <div key={item.id} className="bg-[#f8f8f8] rounded-lg p-3 mb-4 flex gap-4">
          <img src={item.img} alt={item.title} className="w-24 h-24 object-contain" />

          <div className="flex-1">
            <div className="font-medium text-sm text-black mb-1">{item.title}</div>

            {/* Availability */}
            {!item.inStock ? (
              <div className="text-red-600 text-sm font-medium mb-2">
                {item.status}
              </div>
            ) : (
              <>
                <div className="text-black font-semibold text-[18px] mb-1">{item.price}</div>
                <div className="text-green-700 mb-1">{item.status}</div>
                <div className="text-blue-600 text-xs underline">{item.returnText}</div>
              </>
            )}

            {/* Buttons */}
            <div className="flex gap-2 flex-wrap mt-3">
              {item.actions.map((action, i) => (
                <button
                  key={i}
                  className="border border-gray-300 rounded-full px-3 py-1 text-xs bg-white hover:bg-gray-100"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SavedForLater;
