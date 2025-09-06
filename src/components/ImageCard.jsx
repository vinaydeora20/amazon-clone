import React from "react";
const ImageCard = ({ image , text}) => {
  return (
    <div className=" bg-white  border-gray-200 rounded-lg  dark:border-gray-700">
      <img className="rounded-t-lg w-full h-auto" src={image} alt="Card" />
      <div className="p-1">
        <p className="font-medium">{text}</p>
      </div>
    </div>
  );
};

export default ImageCard;
