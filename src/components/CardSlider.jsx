
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

const CardSlider = () => {
  const slides = [
    // First card with 4 small images
    {
      type: "quad",
      images: [
        {
          image: "https://m.media-amazon.com/images/I/012911xUB5L._SS140_.png",
          text: "Amazon Pay"
        },
        {
          image: "https://m.media-amazon.com/images/I/01G5s6LW+iL._SS140_.png",
          text: "Recharge"
        },
        {
          image: "https://m.media-amazon.com/images/I/01Pi9W2Y7LL._SS140_.png",
          text: "Rewards"
        },
        {
          image: "https://m.media-amazon.com/images/I/11v3IKVQSBL._SS140_.png",
          text: "Offers"
        }
      ],
      // label: "Payments"
    },
    // Other cards with single images
    {
      type: "single",
      image: "https://m.media-amazon.com/images/I/41hLOeOHVpL._MCnd_AC_.jpg",
      text: "Keep Shopping For Laptops"
    },
    {
      type: "single",
      image: "https://m.media-amazon.com/images/I/41bZQMzy1IL._MCnd_AC_.jpg",
      text: "Keep Shopping For Mobiles"
    },
    {
      type: "single",
      image: "https://m.media-amazon.com/images/I/41PKOU+juAL._MCnd_AC_.jpg",
      text: "Electronics Deals"
    },
     {
      type: "single",
      image: "https://m.media-amazon.com/images/I/61PGnZugQIL._AC_SS250_.jpg",
      text: "Electronics Deals"
    }

  ];

  return (
    <div className="w-full relative">
      <Swiper
        modules={[Navigation]}
        slidesPerView={2}
        spaceBetween={10}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        breakpoints={{
          640: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        className="mySwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative overflow-hidden   rounded-lg bg-white">
              {/* Label */}
              <div className="w-full bg-white text-black mt-[2px] ml-[2px]">
                <span className="text-lg font-semibold">
                  {slide.type === "quad" ? slide.label : slide.text}
                </span>
              </div>
              
              {/* Content */}
              {slide.type === "quad" ? (
                <div className="grid grid-cols-2 gap-2 p-2">
                  {slide.images.map((item, idx) => (
                    <div key={idx} className="flex flex-col items-center p-1">
                      <div className="w-16 h-16 mb-1">
                        <img 
                          src={item.image} 
                          alt={item.text}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <span className="text-xs text-center">{item.text}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="h-[9rem] p-2">
                  <img 
                    src={slide.image} 
                    alt={slide.text}
                    className="w-full h-full object-contain"
                  />
                </div>
              )}
            </div>
          </SwiperSlide>
        ))}

        {/* Navigation Buttons */}
        {/* <div className="swiper-button-prev !text-gray-600 !w-8 !h-8 !bg-white !rounded-full !shadow-md"></div>
        <div className="swiper-button-next !text-gray-600 !w-8 !h-8 !bg-white !rounded-full !shadow-md"></div> */}
      </Swiper>
    </div>
  );
};

export default CardSlider;