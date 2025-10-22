import React from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Swiper, SwiperSlide } from "swiper/react";

// Swiper CSS
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

// Local Assets Import
import legoSet from "../assets/images/legoset.jpg";
import ToyCar from "../assets/images/cycle.png";
import DollHouse from "../assets/images/dollhouse.jpeg";

// Swiper Modules
import { Pagination, Navigation, Autoplay } from "swiper/modules";

// Toy Data Array (3 images duplicated to make 6)
const popularToys = [
  { id: 1, name: "Lego Set", price: 49.99, rating: 4.7, quantity: 75, thumbnail: legoSet },
  { id: 2, name: "Toy Car Set", price: 29.99, rating: 4.4, quantity: 50, thumbnail: ToyCar },
  { id: 3, name: "Doll House", price: 59.99, rating: 4.8, quantity: 30, thumbnail: DollHouse },
  { id: 4, name: "Lego Set", price: 49.99, rating: 4.7, quantity: 75, thumbnail: legoSet },
  { id: 5, name: "Toy Car Set", price: 29.99, rating: 4.4, quantity: 50, thumbnail: ToyCar },
  { id: 6, name: "Doll House", price: 59.99, rating: 4.8, quantity: 30, thumbnail: DollHouse },
];

export default function Home() {
  const navigate = useNavigate();

  const handleViewDetails = (toyId) => {
    navigate(`/toy/${toyId}`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <Helmet>
        <title>ToyTopia — Home</title>
      </Helmet>

      {/* ----------------- Swiper Slider Section ----------------- */}
      <Swiper
        modules={[Pagination, Navigation, Autoplay]}
        spaceBetween={30}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        speed={1000}
        className="mb-10 h-[400px] md:h-[500px] rounded-lg overflow-hidden shadow-lg"
      >
        {popularToys.slice(0, 3).map((toy) => (
          <SwiperSlide key={toy.id} className="relative rounded-lg overflow-hidden">
            <img
              src={toy.thumbnail}
              alt={toy.name}
              className="w-full h-full object-cover rounded-lg"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex flex-col items-center justify-end p-4 text-center rounded-lg">
              <h3 className="text-3xl sm:text-5xl font-extrabold text-white drop-shadow-lg mb-2">
                {toy.name} - Shop Now!
              </h3>
              <p className="text-xl text-yellow-300 drop-shadow-md">
                Rated: {toy.rating} ⭐
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* ----------------- Popular Toys Grid Section ----------------- */}
      <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-800">
        Popular Toys
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularToys.map((toy) => (
          <div
            key={toy.id}
            onClick={() => handleViewDetails(toy.id)}
            className="card bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 rounded-lg overflow-hidden border border-gray-100 cursor-pointer transform hover:scale-[1.02]"
          >
            <img
              src={toy.thumbnail}
              alt={toy.name}
              className="w-full h-52 object-cover transition-transform duration-300 hover:scale-[1.05]"
            />
            <div className="p-4 text-center">
              <h3 className="text-xl font-bold mb-2 text-primary">{toy.name}</h3>
              <div className="space-y-1 text-sm text-gray-600">
                <p>
                  <span className="font-medium">Price:</span> ${toy.price}
                </p>
                <p>
                  <span className="font-medium">Rating:</span> {toy.rating} ⭐
                </p>
                <p>
                  <span className="font-medium">Available:</span> {toy.quantity} pcs
                </p>
              </div>
              <button
                className="mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewDetails(toy.id);
                }}
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
