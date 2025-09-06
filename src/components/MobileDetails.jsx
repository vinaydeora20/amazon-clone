// import React from "react";

// const MobileDetails = () => {
//   return (
//     <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-sm">
//       {/* Title */}
//       <h2 className="text-xl font-semibold mb-4">Details</h2>
      
//       {/* Details Grid */}
//       <div className="grid grid-cols-2 gap-y-3 mb-6">
//         <div className="text-gray-500">Brand</div>
//         <div>Apple</div>
        
//         <div className="text-gray-500">Operating System</div>
//         <div>iOS</div>
        
//         <div className="text-gray-500">RAM Memory</div>
//         <div>128 GB<br/><span className="text-sm text-gray-500">Installed Size</span></div>
        
//         <div className="text-gray-500">Memory Storage</div>
//         <div>128 GB<br/><span className="text-sm text-gray-500">Capacity</span></div>
        
//         <div className="text-gray-500">Screen Size</div>
//         <div>6.1 Inches</div>
        
//         <div className="text-gray-500">Model Name</div>
//         <div>iPhone 16</div>
        
//         <div className="text-gray-500">Network Service</div>
//         <div>Unlocked for All Carriers<br/><span className="text-sm text-gray-500">Provider</span></div>
//       </div>
      
//       {/* See More Link */}
//       <div className="">
//         <a href="#" className="text-blue-500 flex items-center">
//           <span className="mr-1">✔</span> See more
//         </a>
//       </div>
      
//       {/* GST Offer */}
//       <div className="  rounded-md mb-6">
//         <p className="text-sm text-black">
//           Save up to 28% with GST input credit<br/>
//           <a href="#" className="font-semibold underline text-blue-500 ">Sign in/Create a free business account</a>
//         </p>
//       </div>
      
     
//     </div>
//   );
// };

// export default MobileDetails;

import React from "react";

const MobileDetails = ({ product }) => {
  const info = product.info;

  return (
    <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow-sm">
      {/* Title */}
      <h2 className="text-xl font-semibold mb-4">Details</h2>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-y-3 mb-6">
        <div className="text-gray-500">Brand</div>
        <div>{info.brand}</div>

        <div className="text-gray-500">Operating System</div>
        <div>{info.operatingSystem}</div>

        <div className="text-gray-500">RAM Memory</div>
        <div>
          {info.ramMemory}
          {info.ramNote && (
            <br />
          )}
          {info.ramNote && (
            <span className="text-sm text-gray-500">{info.ramNote}</span>
          )}
        </div>

        <div className="text-gray-500">Memory Storage</div>
        <div>
          {info.memoryStorage}
          {info.storageNote && (
            <br />
          )}
          {info.storageNote && (
            <span className="text-sm text-gray-500">{info.storageNote}</span>
          )}
        </div>

        <div className="text-gray-500">Screen Size</div>
        <div>{info.screenSize}</div>

        <div className="text-gray-500">Model Name</div>
        <div>{info.modelName}</div>

        <div className="text-gray-500">Network Service</div>
        <div>
          {info.networkService}
          {info.networkNote && (
            <br />
          )}
          {info.networkNote && (
            <span className="text-sm text-gray-500">{info.networkNote}</span>
          )}
        </div>
      </div>

      {/* See More Link */}
      <div>
        <a href="#" className="text-blue-500 flex items-center">
          <span className="mr-1">✔</span> See more
        </a>
      </div>

      {/* GST Offer */}
      <div className="rounded-md mb-6">
        <p className="text-sm text-black">
          Save up to 28% with GST input credit
          <br />
          <a href="#" className="font-semibold underline text-blue-500">
            Sign in/Create a free business account
          </a>
        </p>
      </div>
    </div>
  );
};

export default MobileDetails;
