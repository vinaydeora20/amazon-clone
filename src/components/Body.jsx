
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import Slider from "./Slider";
import Footer from "./Footer";
import BelowNavbar from "./BelowNavbar";
import CardSlider from "./CardSlider";
import ImageCard from "./ImageCard";
import imageData from '../utils/json/Section/imagecard1.json'
import imageData2 from '../utils/json/Section/imagecard2.json'
import imageData3 from '../utils/json/Section/imagecard3.json'
import imageData4 from '../utils/json/Section/imagecard4.json'
import imageData5 from '../utils/json/Section/imagecard5.json'
import imageData6 from '../utils/json/Section/imagecard6.json'
import imageData7 from '../utils/json/Section/imagecard7.json'
import dummyData from '../utils/json/ProductsData/BodyProducts.json'



const Body = () => {
  const [filterRestaurants, setfilterRestaurants] = useState([]);


  useEffect(() => {
    getAllData();
  }, []);

  const getAllData = async () => {
    // Use Dummy Data
    setfilterRestaurants(dummyData);
  };

  return filterRestaurants.length === 0 ? (
    <div className="p-7 m-8 mx-12 ">
      <Shimmer />
    </div>
  ) : (
    <>
      <BelowNavbar />
      <div className="" >
        <Slider />
      </div>

      <div className="">
        {/* Overlay Content (CardSlider) */}
        <div className="relative z-10 flex justify-center items-center h-full mt-[-110px]" >
          <CardSlider />
        </div>

        {/*  cards -1*/}
        <div className="flex flex-wrap p-4">
          <span
            className="a-truncate-cut text-xl font-semibold"
            aria-hidden="true"
            style={{ height: "auto" }}

          >
            Get up to ₹150 cashback today | #CrazyLowPrices on Bazaar
          </span>
          {imageData.map((item, index) => (
            <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
              <ImageCard image={item.image} text={item.text} />
            </div>
          ))}
        </div>
        <div className="">
          <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/329ada23-efb3-4b69-bad6-2a3dedf71fef.jpg" alt="" />
        </div>
      </div>

      {/*  cards -2*/}
      <div className="flex flex-wrap p-4">
        <span
          className="a-truncate-cut text-xl font-semibold"
          aria-hidden="true"
          style={{ height: "auto" }}

        >
          Beauty & makeup | Min. 35% off
        </span>
        {imageData2.map((item, index) => (
          <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
            <ImageCard image={item.image} text={item.text} />
          </div>
        ))}
      </div>

      {/*  cards -3 */}
      <div className="flex flex-wrap p-4">
        <div
          className="a-truncate-cut text-xl font-semibold"
          aria-hidden="true"
          style={{ height: "auto" }}

        >
          Continue shopping deals in Cell Phones and Accessories
        </div>
        {imageData3.map((item, index) => (
          <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
            <ImageCard image={item.image} text={item.text} />
          </div>
        ))}
      </div>
      <div className="">
        <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/24b11d5c-14f4-4782-a9c7-997729bc4888.jpg" alt="" />
      </div>

      {/*  cards -4 */}
      <div className="flex flex-wrap p-4">
        <span
          className="a-truncate-cut text-xl font-semibold"
          aria-hidden="true"
          style={{ height: "auto" }}

        >
          Related to items you have viewed in Smartphones & basic mobiles
        </span>
        {imageData4.map((item, index) => (
          <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
            <ImageCard image={item.image} text={item.text} />
          </div>
        ))}

      </div>
      <div className="">
        <img src="https://m.media-amazon.com/images/I/61BK4rkVztL._Z…2hpdGUiPjwvc3Bhbj4=,21,443,600,40,0_SY0_SX0__.jpg" alt="" />
      </div>

      {/*  cards -5 */}
      <div className="flex flex-wrap p-4">
        <span
          className="a-truncate-cut text-xl font-semibold"
          aria-hidden="true"
          style={{ height: "auto" }}
        >
          Explore deals in these categories
        </span>
        {imageData5.map((item, index) => (
          <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
            <ImageCard image={item.image} text={item.text} />
          </div>
        ))}
      </div>
      <div className="">
        <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/64eefe31-737b-47b4-9958-9091467b99cb.jpg" alt="" />
      </div>

      {/*  cards -6 */}
      <div className="flex flex-wrap p-4">
        <span
          className="a-truncate-cut text-xl font-semibold"
          aria-hidden="true"
          style={{ height: "auto" }}

        >
          Related top picks for you
        </span>
        {imageData6.map((item, index) => (
          <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
            <ImageCard image={item.image} text={item.text} />
          </div>
        ))}
      </div>
      <div className="">
        <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/70429181-8d93-4123-88bd-afad52cc6b73.jpg" alt="" />
      </div>

      {/*  cards -7 */}
      <div className="flex flex-wrap p-4">
        <span
          className="a-truncate-cut text-xl font-semibold"
          aria-hidden="true"
          style={{ height: "auto" }}

        >
          Deals inspired by your recent history
        </span>
        {imageData7.map((item, index) => (
          <div key={index} className="w-1/2 p-2"> {/* Each card takes 50% width */}
            <ImageCard image={item.image} text={item.text} />
          </div>
        ))}
      </div>
      <div className="">
        <img src="https://m.media-amazon.com/images/S/al-eu-726f4d26-7fdb/f3014bc5-0216-4e94-ac8a-f5bf60e9654c.jpg" alt="" />
      </div>

      <div className="py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-5">
          <div className="flex flex-wrap -mx-2">
            {filterRestaurants?.map((item) => (
              <div
                key={item?.info?.id}
                className="w-1/2 sm:w-1/2 md:w-1/3 lg:w-1/4 xl:w-1/4 px-2 mb-4"
              >
                <Link to={`/product/${item.info.id}`}>
                  <ProductCard {...item.info} />
                </Link>
              </div>
            ))}
          </div>
        </div>
        <Footer />

      </div>
    </>
  );
};

export default Body;
