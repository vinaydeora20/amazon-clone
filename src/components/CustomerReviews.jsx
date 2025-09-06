

import React from "react";
import {  useSelector } from "react-redux";


const CustomerReviews = ({product}) => {

const reviews = product?.info?.reviews || [];

  return (
    <div className="max-w-[980px] mx-auto p-4">
      <h2 className="text-[28px] font-normal text-[#0F1111] mb-[20px] font-[inherit]">
        Top reviews from India
      </h2>

      {reviews?.map((review, index) => (
        <div 
          key={index} 
          className={`border-b border-[#DDD] pb-[20px] ${index < reviews.length - 1 ? 'mb-[20px]' : ''}`}
        >
          {/* Review Content */}
          <div className="mb-[4px]">
            <span className="text-[14px] font-bold text-[#0F1111]">{review.author}</span>
          </div>
          
          <div className="mb-[4px] flex items-center">
            {review.verified && (
              <span className="text-[12px] text-[#C45500] mr-[8px]">Verified Purchase</span>
            )}
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`w-[14px] h-[14px] ${i < review.rating ? 'text-[#FFA41C]' : 'text-[#DDD]'}`}
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              ))}
            </div>
          </div>
          
          <div className="mb-[4px]">
            <span className="text-[16px] font-bold text-[#0F1111]">
              {review.title}
            </span>
          </div>
          
          <div className="mb-[8px]">
            <span className="text-[12px] text-[#565959]">
              Reviewed in India on {review.date}
            </span>
            <br />
            <span className="text-[12px] text-[#565959]">
              {review.variant}
            </span>
          </div>
          
          <div className="mb-[8px]">
            <p className="text-[14px] text-[#0F1111]">
              {review.content.substring(0, 200)}...
              <span className="text-[14px] text-[#007185] hover:text-[#C7511F] hover:underline cursor-pointer">
                See more
              </span>
            </p>
          </div>
          
          <div className="mb-[8px]">
            <span className="text-[12px] text-[#565959]">
              {review.helpfulCount} people found this helpful
            </span>
          </div>
          
          <div className="flex gap-[20px]">
            <button className="text-[12px] text-[#565959] hover:text-[#C45500] hover:underline flex items-center">
              <svg className="w-[14px] h-[14px] mr-[4px]" viewBox="0 0 24 24" fill="none">
                <path d="M2 12H4V21H2V12ZM22 10V13C22 13.552 21.552 14 21 14H15V21L8 14H6C4.895 14 4 13.105 4 12V6C4 4.895 4.895 4 6 4H21C21.552 4 22 4.448 22 5V8H24V5C24 3.343 22.657 2 21 2H6C3.791 2 2 3.791 2 6V12Z" fill="#565959" />
              </svg>
              Helpful
            </button>
            <button className="text-[12px] text-[#565959] hover:text-[#C45500] hover:underline">
              Share
            </button>
            <button className="text-[12px] text-[#565959] hover:text-[#C45500] hover:underline">
              Report
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

// Example usage:
// <CustomerReviews reviews={dummyReviews} />

export default CustomerReviews;
