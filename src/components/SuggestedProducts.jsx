
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from "react-redux";
import { addItem } from "../utils/cartSlice";
import AmazonTopBanner from './AmazonTopBanner';
import dummyProducts from '../utils/json/ProductsData/suggestionProductData.json';
import PrimeFilter from './PrimeFilter';

const SuggestedProducts = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const [searchResults, setSearchResults] = useState([]);

  const AddProductToCart = (product) => {
    dispatch(addItem(product));
    // Optionally show toast here
  };

  useEffect(() => {
    const searchTerm = decodeURIComponent(id || '').toLowerCase();

    const exactMatch = dummyProducts.find(
      (product) => product.info.name.toLowerCase() === searchTerm
    );

    const remainingProducts = dummyProducts.filter(
      (product) => !exactMatch || product.info.name.toLowerCase() !== searchTerm
    );

    const finalResults = exactMatch
      ? [exactMatch, ...remainingProducts]
      : dummyProducts;

    setSearchResults(finalResults);
  }, [id]);

  return (
    <div className="">
      <PrimeFilter />
      <AmazonTopBanner />

      <h2 className="text-xl font-semibold mb-4">
        {/* Results for: "{decodeURIComponent(id || '')}" */}
      </h2>

      {searchResults.length > 0 ? (
        <div className="flex flex-col gap-6">
          {searchResults.map((product, index) => {
            const info = product.info;
            const isExactMatch =
              index === 0 &&
              info.name.toLowerCase() === decodeURIComponent(id || '').toLowerCase();

            return (
              <Link to={`/product/${info.id}`} key={info.id}>
                <div className="w-full rounded-lg shadow p-4 flex flex-row gap-4 bg-white relative">
                  {/* Image on the Left */}
                  <img
                    className="w-40 h-40 object-contain flex-shrink-0 mt-[4.5rem]"
                    src={info.images[0]}
                    alt={info.name}
                  />

                  {/* Content on the Right */}
                  <div className="flex flex-col justify-between flex-1">
                    <h3 className="text-base font-semibold text-gray-900 line-clamp-2">
                      {info.name}
                    </h3>

                    {/* Static Rating */}
                    <div className="flex items-center text-sm mt-1">
                      <span className="text-yellow-500 mr-1">★★★★☆</span>
                      <span className="text-gray-600">(276)</span>
                    </div>

                    <p className="text-xs text-gray-600 mt-1">
                      200+ bought in past month
                    </p>

                    {/* Price Info */}
                    <div className="mt-2">
                      <p className="text-lg font-bold text-gray-900">{info.price}</p>
                      <p className="text-sm line-through text-gray-500">M.R.P. ₹1,44,900</p>
                      <p className="text-green-600 text-sm font-medium mt-1">
                        Buy for {info.discountPrice}{' '}
                        <span className="text-gray-500">with HDFC Bank credit card</span>
                      </p>
                    </div>

                    {/* Delivery Info */}
                    <p className="text-sm text-gray-700 mt-2">
                      FREE delivery <strong>Wed, 23 Jul</strong>
                      <br />
                      <span className="text-blue-600">
                        Or Prime members get FREE delivery Mon, 21 Jul
                      </span>
                    </p>

                    {/* Add to Cart */}
                    <button
                      onClick={() => AddProductToCart(product)}
                      className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold mt-2 py-2 px-6 w-full rounded-full"
                    >
                      Add to Cart
                    </button>
                  </div>

                  {/* Top Result Label */}
                  {isExactMatch && (
                    <span className="absolute top-2 right-2 text-xs font-semibold text-orange-600 bg-orange-100 px-2 py-0.5 rounded">
                      Top Result
                    </span>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <p>No matching products found.</p>
      )}
    </div>
  );
};

export default SuggestedProducts;
