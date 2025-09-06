import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem, buyProduct } from "../utils/cartSlice";
import ShopWithConfidance from "./ShopWithConfidance";
import Checkout from "./Checkout";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";
import LimitedTimeOffer from "./LimitedTimeOffer";
import dummyData from '../utils/json/ProductsData/suggestionProductData.json'
import ProductVariantSlider from "./ProductVariantSlider";
import MobileDetails from "./MobileDetails";
import ProductComparison from "./ProductComparison";
import CustomerReviews from "./CustomerReviews";
import CategoryFooter from "./CategoryFooter";
import FrequentlyBoughtTogether from "./FrequentlyBoughtTogether";
import OfferList from "./OfferList";


const ProductInfo = () => {
  const { mobId } = useParams();
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items);

  const [product, setProduct] = useState([]);
  const [isCheckout, setIsCheckout] = useState(false);

  useEffect(() => {
    const productData = dummyData.find((item) => item.info.id === mobId);
    setProduct(productData);
  }, [mobId]);
  // console.log('product', product)
  const handleBuyNow = (product) => {
    dispatch(buyProduct(product));
    setIsCheckout(true);
  };

  const AddProductToCart = (product) => {
    dispatch(addItem(product));
  };

  if (!product || !product.info || !product.info.images) {
    return (
      <div className="text-center text-xl text-gray-600 py-20">Loading...</div>
    );
  }

  if (isCheckout) {
    return (
      <Checkout
        cartItems={cartItems}
        onBackToCart={() => setIsCheckout(false)}
      />
    );
  }

  // Transform images for react-image-gallery
  const galleryImages = product.info.images.map((url) => ({
    original: url,
    thumbnail: url,
  }));

  return (
    <>
      <div className="flex flex-col lg:flex-row items-center justify-center p-2">
        <div className="flex-shrink-0 mb-6 lg:mb-0 lg:mr-8 w-full max-w-lg">
          <div className="w-full max-w-[400px]  p-3 font-sans">
            <div className="flex gap-3">
              {/* Left Side - Store Image */}
              <div className="flex-shrink-0">
                <img
                  src="https://m.media-amazon.com/images/S/abs-image-upload-na/c/AmazonStores/A21TJRUUN4KGV/bfa458b030ebc3d78e55f57db91b9667.w400.h401._SS200_.png"
                  alt="Store"
                  className="w-[40px] h-[40px] rounded-full  mt-1 object-contain border border-gray-200"
                />
              </div>

              {/* Right Side - Store Details */}
              <div className="flex-1">
                {/* Store Name + Star Rating (aligned to baseline) */}
                <div className="flex justify-between items-baseline">
                  <span className="text-[17px] font-bold text-gray-900 leading-tight">
                    Apple
                  </span>

                  {/* Amazon-style Star Rating */}
                  <div className="flex items-center">
                    {/* 4.5 Stars */}
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg
                          key={i}
                          className={`w-3 h-3 ${i < 4 ? 'text-yellow-400' : 'text-gray-300'}`}
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118l-2.8-2.034c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>

                    {/* Rating Number (Amazon style) */}
                    <span className="ml-1 text-[12px] font-normal text-gray-500">
                      4.5
                    </span>
                  </div>
                </div>

                {/* "Visit the store" link */}
                <div className="mt-[5px]">
                  <a
                    href="#"
                    className="text-[13px] font-medium text-[#007185] hover:text-[#C7511F] hover:underline"
                  >
                    Visit the store
                  </a>
                </div>
              </div>
            </div>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            {product.info.name}
          </p>
          {/* ✅ Image Gallery */}
          <ImageGallery items={galleryImages} showPlayButton={false} />
        </div>


      </div>

      <div className="p-4">
        {/* Limited Time Deal */}
        <div className="bg-[#B12704] text-white text-xs font-bold px-2 py-1 rounded-sm inline-block mb-2">
          Limited time deal
        </div>
        {/* Price Section */}
        <div className="flex items-center mb-1">
          <span className="text-[#B12704] text-lg font-semibold mr-2">-9%</span>
          <span className="text-2xl font-semibold">  {product.info.price}</span>
        </div>
        <div className="text-sm text-gray-600 line-through mb-2">M.R.P.:  {product.info.discountPrice}</div>

        {/* EMI Info */}
        <div className="text-sm mb-3">
          EMI from ₹1,544.{' '}
          <span className="text-[#007185] cursor-pointer">No Cost EMI available. EMI options</span>
          <br />
          Inclusive of all taxes
        </div>
      </div>
      <ProductVariantSlider items={galleryImages} product={product} />

      <div className=" border border-gray-300 rounded-md p-4 bg-white font-sans">

        {/* EMI Boxes */}
        <div className="flex gap-2 mb-4">
          <div className="border border-gray-300 rounded p-2 text-xs text-center flex-1">
            <div>
              Buy for <b>₹29,999</b> with EMI
            </div>
            <div className="text-[#B12704]">HDFC Credit Cards</div>
            <div className="text-gray-600">-₹2,000</div>
          </div>
          <div className="border border-gray-300 rounded p-2 text-xs text-center flex-1">
            <div>
              Buy for <b>₹30,249</b>
            </div>
            <div className="text-[#B12704]">HDFC Credit Cards</div>
          </div>
        </div>

     
     
      </div>
      <OfferList />
      <div className="p-4">
          {/* Total */}
        <div className="border-t border-gray-200 pt-3 text-base font-semibold mt-2">
          Total:  {product.info.price}
        </div>

        {/* In stock */}
        <div className="text-green-700 font-medium my-2">In stock</div>

        {/* Add to Cart */}
        <button
          onClick={() => AddProductToCart(product)}
          className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-full w-full text-center"
        >
          Add to Cart
        </button>
        <button
          onClick={() => handleBuyNow(product)}
          className="bg-orange-500 mt-3 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-full w-full text-center"
        >
          Buy Now
        </button>
      </div>
      
      <ShopWithConfidance />

      <MobileDetails product={product} />
      <FrequentlyBoughtTogether />
      <ProductComparison />
      <CustomerReviews product={product} />
      <CategoryFooter />
    </>
  );
};

export default ProductInfo;
