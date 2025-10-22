import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const allToysData = [
  {
    toyId: 1,
    toyName: "Lego Classic Bricks",
    sellerName: "Toys R Us Local",
    sellerEmail: "contact@toysruslocal.com",
    price: 49.99,
    rating: 4.7,
    availableQuantity: 75,
    description:
      "A timeless set of colorful Lego bricks that encourages creativity and problem-solving. Kids can build anything they imagine, from houses to vehicles.",
    pictureURL:
      "https://cdn.pixabay.com/photo/2016/03/31/20/11/lego-1297582_1280.png",
    subCategory: "Building Blocks",
  },
  {
    toyId: 2,
    toyName: "Remote Control Car",
    sellerName: "Speedy Toys Inc.",
    sellerEmail: "sales@speedytoys.com",
    price: 29.99,
    rating: 4.4,
    availableQuantity: 50,
    description:
      "Experience thrilling races with this high-speed remote control car. Durable design and easy-to-use controls make it perfect for all ages.",
    pictureURL: "https://example.com/toycar.jpg",
    subCategory: "Remote Control",
  },
  {
    toyId: 3,
    toyName: "Princess Doll House",
    sellerName: "Dreamy Homes Co.",
    sellerEmail: "info@dreamyhomes.net",
    price: 59.99,
    rating: 4.8,
    availableQuantity: 30,
    description:
      "A beautiful three-story dollhouse complete with miniature furniture, perfect for imaginative play and storytelling.",
    pictureURL: "https://example.com/dollhouse.jpg",
    subCategory: "Dolls & Accessories",
  },
  {
    toyId: 4,
    toyName: "Puzzle Game",
    sellerName: "BrainBoost Toys",
    sellerEmail: "hello@brainboost.com",
    price: 14.99,
    rating: 4.6,
    availableQuantity: 60,
    description:
      "Challenging puzzle game that enhances logical thinking and patience.",
    pictureURL: "https://example.com/puzzle.jpg",
    subCategory: "Puzzles",
  },
  {
    toyId: 5,
    toyName: "Stuffed Animal",
    sellerName: "Cuddle Co.",
    sellerEmail: "support@cuddleco.com",
    price: 24.99,
    rating: 4.9,
    availableQuantity: 40,
    description: "Soft and cuddly plush toy perfect for hugs and comfort.",
    pictureURL: "https://example.com/stuffedanimal.jpg",
    subCategory: "Plush Toys",
  },
  {
    toyId: 6,
    toyName: "Action Figure",
    sellerName: "Hero Toys",
    sellerEmail: "contact@herotoys.com",
    price: 19.99,
    rating: 4.5,
    availableQuantity: 100,
    description: "Superhero action figure with moveable joints.",
    pictureURL: "https://example.com/actionfigure.jpg",
    subCategory: "Action Figures",
  },
];

export default function ToyCard() {
  const { id } = useParams();
  const [toy, setToy] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);

    const foundToy = allToysData.find((t) => t.toyId === parseInt(id));
    if (foundToy) {
      setToy(foundToy);
    } else {
      setError(true);
    }
    setLoading(false);
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl font-semibold">Loading toy details...</p>
      </div>
    );
  }

  if (error || !toy) {
    return (
      <div className="flex flex-col justify-center items-center h-screen">
        <p className="text-2xl font-bold text-red-600">Toy Not Found!</p>
        <p className="text-lg text-gray-700 mt-2">
          The toy you are looking for does not exist.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Helmet>
        <title>ToyTopia — {toy.toyName}</title>
      </Helmet>

      <div className="bg-white shadow-xl rounded-lg overflow-hidden md:flex md:max-w-4xl mx-auto my-8">
        <div className="md:w-1/2">
          <img
            src={toy.pictureURL}
            alt={toy.toyName}
            className="w-full h-64 md:h-full object-cover"
          />
        </div>
        <div className="md:w-1/2 p-6">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
            {toy.toyName}
          </h1>
          <p className="text-lg text-gray-700 mb-2">
            <span className="font-semibold">Category:</span> {toy.subCategory}
          </p>
          <p className="text-lg text-gray-700 mb-2">
            <span className="font-semibold">Seller:</span> {toy.sellerName}
          </p>
          <p className="text-gray-600 mb-4">
            <span className="font-semibold">Contact:</span> {toy.sellerEmail}
          </p>

          <div className="flex items-baseline mb-4">
            <span className="text-5xl font-bold text-green-600">
              ${toy.price}
            </span>
            <span className="text-xl text-gray-500 ml-2">USD</span>
          </div>

          <p className="text-lg text-gray-800 mb-4">
            <span className="font-semibold">Rating:</span> {toy.rating} ⭐
          </p>
          <p className="text-lg text-gray-800 mb-4">
            <span className="font-semibold">Available:</span>{" "}
            {toy.availableQuantity} pcs
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            {toy.description}
          </p>

          <button className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors text-xl">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

