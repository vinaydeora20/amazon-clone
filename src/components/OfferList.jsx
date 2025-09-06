import React from 'react';

const OfferList = () => {
  const offers = [
    {
      icon: (
        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" stroke="currentColor" />
          <path d="M12 8v4l2 2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      title: 'See all offers & discounts',
      subtitle: '',
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 17v-2h4v-2H5a1 1 0 01-1-1v-4a1 1 0 011-1h3V5h2v4H6v2h3v2H6v2h3v4H7v-2H4zM20 7v2h-4v2h3a1 1 0 011 1v4a1 1 0 01-1 1h-3v2h-2v-4h4v-2h-3v-2h3V7h-3V5h2v2h3z" />
        </svg>
      ),
      title: 'Exchange Your Old Phone',
      subtitle: 'Save upto ₹36,350',
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-300" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 1010 10A10.011 10.011 0 0012 2zm1 14.93V17h-2v-.07a8.005 8.005 0 01-6.93-6.93H7v-2H4.07A8.005 8.005 0 0111 4.07V7h2V4.07a8.005 8.005 0 016.93 6.93H17v2h2.93A8.005 8.005 0 0113 16.93z" />
        </svg>
      ),
      title: 'Add Phone setup',
      subtitle: 'Expert service after delivery',
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4 4h16v2H4zm0 6h16v2H4zm0 6h10v2H4z" />
        </svg>
      ),
      title: 'Add Accessories',
      subtitle: 'Recommended accessories with this iPhone',
    },
    {
      icon: (
        <svg className="w-5 h-5 text-orange-500" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <path d="M12 2l7 7v11a2 2 0 01-2 2H7a2 2 0 01-2-2V9l7-7z" />
          <path d="M12 11v2m0 4h.01" />
        </svg>
      ),
      title: 'Amazon protect',
      subtitle: 'Unlimited claims, 50 GB of iCloud+',
    },
  ];

  return (
    <div className="w-full bg-white text-[14px] font-sans">
      {offers.map((offer, index) => (
        <div
          key={index}
          className="flex justify-between items-start border-b border-gray-200 px-4 py-3 hover:bg-gray-50 cursor-pointer"
        >
          <div className="flex items-start gap-3">
            <div className="mt-[2px]">{offer.icon}</div>
            <div>
              <div className="font-medium text-[#111]">{offer.title}</div>
              {offer.subtitle && (
                <div className="text-[#555] text-[13px]">{offer.subtitle}</div>
              )}
            </div>
          </div>
          <div className="mt-[2px]">
            <svg
              className="w-4 h-4 text-gray-400"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};

export default OfferList;
