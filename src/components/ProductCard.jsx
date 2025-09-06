
import React from "react";
import offerImg from "../utils/assets/offer.png";

const getStars = (rating) => {
  const r = rating === "--" ? 4.2 : parseFloat(rating);
  const fullStars = Math.floor(r);
  const hasHalfStar = r - fullStars >= 0.25 && r - fullStars < 0.75;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  const stars = [];

  for (let i = 0; i < fullStars; i++) {
    stars.push(<span key={`full-${i}`} className="text-yellow-500 text-base">★</span>);
  }

  // if (hasHalfStar) {
  //   stars.push(<span key="half" className="text-yellow-500 text-base">⯨</span>); // You can replace this with a better half-star if needed
  // }

  for (let i = 0; i < emptyStars; i++) {
    stars.push(<span key={`empty-${i}`} className="text-yellow-500 text-base">☆</span>);
  }

  return stars;
};

const formatRating = (rating) => {
  if (rating === "--") return "4.2";
  const num = parseFloat(rating);
  if (isNaN(num)) return "N/A";
  return num.toFixed(1);
};

const ProductCard = ({
  name,
  cloudinaryImageId,
  category,
  avgRating,
  price,
  discountPrice,
  description,
}) => {
  const stars = getStars(avgRating);
  const formattedRating = formatRating(avgRating);

  return (
    <div className="w-full h-full bg-white  ">
      <img
        className="w-full h-56 object-scale-down"
        src={cloudinaryImageId}
        alt="Product Image"
      />
      <div className="mt-4">
        {/* <h3 className="text-xl font-semibold pl-2">{name}</h3> */}
        <p className="text-gray-600 text-sm pl-2">{category}</p>
        <p className="text-gray-600 text-sm pl-2 line-clamp-2">{description}</p>
        <div className="flex items-center pl-2 text-sm text-gray-600">
          <span className="mr-1">{formattedRating}</span>
          <div className="flex gap-0.5">{stars}</div>
        </div>

    <p className="text-sm pl-2 mt-1">
      <span className="text-green-600 font-semibold mr-2">90% off</span>
      <span className="line-through text-gray-500 mr-2">{price}</span>
        </p>
        
        <div className="flex items-center pl-2 mt-1">
        <span className="text-black  " style={{fontSize:'14px', fontWeight:'500'}}>₹ {discountPrice}</span>
          {/* <div className="ml-1">
            <img
              src="https://rukminim2.flixcart.com/www/200/50/promos/25/06/2024/71af54bd-9160-41ff-81cc-c55e534dedeb.png?q=90"
              alt="discount-badge"
              className="h-4"
            />
          </div> */}
        </div>



  {/* <span className="text-black  ml-3" style={{fontSize:'14px', fontWeight:'500'}}>₹ {discountPrice}</span>
        <div className="m-1">
          <img src="https://rukminim2.flixcart.com/www/200/50/promos/25/06/2024/71af54bd-9160-41ff-81cc-c55e534dedeb.png?q=90" alt="" className="h-4 mx-1" />
        </div> */}
        <p className="text-xs m-1 text-blue-600 mb-2 h-1 ml-3">
          Free Delevery in Two Days
        </p>
        {/* <div className="flex items-center mt-2 mb-2 pl-2">
          <img src={offerImg} alt="" className="h-4 mx-1" />
        </div> */}
      </div>
    </div>
  );
};

export default ProductCard;
