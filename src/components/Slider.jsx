import React, { useState, useEffect } from "react";

const Slider = () => {
  const images = [
    "https://m.media-amazon.com/images/I/91sRviw6MbL._SR1245,1089_.png",
    "https://m.media-amazon.com/images/I/61HZcIdc2yL._SR1236,1080_.jpg",
    "	https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/13de372e-1cea-4321-a974-cdb31767b6cd.jpg",
"https://m.media-amazon.com/images/I/91CEHarNkkL._SR1245,1089_.png",
"https://m.media-amazon.com/images/I/61tGKc6HlsL._SR1236,1080_.jpg"  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  // Manual navigation
  const goToPrevious = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Carousel Wrapper */}
      <div className="relative h-96 overflow-hidden rounded-lg md:h-96">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={img}
              alt={`Slide ${index}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Indicators */}
      <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full mt-[-7rem] ${
              index === currentIndex ? "bg-white" : "bg-gray-400"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Buttons */}
    
    
    </div>
  );
};

export default Slider;
