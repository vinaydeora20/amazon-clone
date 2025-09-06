
const categories = [
  { image: "https://m.media-amazon.com/images/I/01nDWQ5XCSL._SX100_SY100_.png", label: 'Bazar' },
  { image: "https://m.media-amazon.com/images/I/21QHbXU96AL._SX100_SY100_.png", label: 'Fashion' },
  { image: "https://m.media-amazon.com/images/I/21OQCcPV0tL._SX100_SY100_.png", label: 'Mobile' },
  { image: "https://m.media-amazon.com/images/I/11dcI5r-U6L._SX100_SY100_.png", label: 'Electronics' },
  { image: "https://m.media-amazon.com/images/I/31ICLWjUdHL._SX50_SY50_.png", label: 'Home' },
   { image: "https://m.media-amazon.com/images/I/01SZyAw7k7L._SX100_SY100_.png", label: 'MX Player' },

  { image: "https://m.media-amazon.com/images/I/312t+JcSoDL._SX100_SY100_.jpg", label: 'Deals' },
  { image: 	"https://m.media-amazon.com/images/I/21sUKve+LOL._SX100_SY100_.png", label: 'Travel' },
  { image: "	https://m.media-amazon.com/images/I/21GdO7XYcwL._SX100_SY100_.png", label: 'Shop Live' },
  { image: "	https://m.media-amazon.com/images/I/21xXjwTSVIL._SX100_SY100_.png", label: 'Beauty' },
];

const BelowNavbar = () => {
   return (
    <div className="bg-white shadow-md overflow-x-auto scrollbar-hide">
      <div className="flex whitespace-nowrap items-center gap-4 px-4 py-2">
        {categories.map((item, index) => (
          <div
            key={index}
            className="flex-shrink-0 flex flex-col items-center justify-center w-[70px]"
          >
            <img
              src={item.image}
              alt={item.label}
              className="h-12 md:h-[61px] object-contain"
            />
            <p className="text-[13px] md:text-[14px] font-medium mt-1 text-center">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BelowNavbar;
