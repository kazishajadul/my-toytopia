import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";

// Mock data — no images
const allToysData = [
  { toyId: 1, toyName: "Lego Set", price: 49.99, rating: 4.7, availableQuantity: 75, description: "A timeless Lego brick set.", subCategory: "Building Blocks" },
  { toyId: 2, toyName: "Toy Car", price: 29.99, rating: 4.4, availableQuantity: 50, description: "Fast remote control car.", subCategory: "Remote Control" },
  { toyId: 3, toyName: "Doll House", price: 59.99, rating: 4.8, availableQuantity: 30, description: "Three-story dollhouse.", subCategory: "Dolls & Accessories" },
  { toyId: 4, toyName: "Puzzle Game", price: 14.99, rating: 4.6, availableQuantity: 60, description: "Challenging puzzle game.", subCategory: "Puzzles" },
  { toyId: 5, toyName: "Stuffed Animal", price: 24.99, rating: 4.9, availableQuantity: 40, description: "Soft and cuddly plush toy.", subCategory: "Plush Toys" },
  { toyId: 6, toyName: "Action Figure", price: 19.99, rating: 4.5, availableQuantity: 100, description: "Superhero action figure.", subCategory: "Action Figures" },
];

export default function ToyCard() {
  const { id } = useParams();
  const [toy, setToy] = useState(null);

  useEffect(() => {
    const foundToy = allToysData.find((t) => t.toyId === parseInt(id));
    setToy(foundToy || null);
  }, [id]);

  if (!toy) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-red-600 text-xl font-bold">Toy Not Found!</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Helmet>
        <title>ToyTopia — {toy.toyName}</title>
      </Helmet>

      <div className="bg-white shadow-xl rounded-lg overflow-hidden md:flex md:max-w-5xl mx-auto">
        <div className="w-full p-8 flex flex-col justify-between">
          <h1 className="text-4xl font-extrabold mb-4">{toy.toyName}</h1>
          <p className="text-gray-700 mb-2"><span className="font-semibold">Category:</span> {toy.subCategory}</p>
          <p className="text-gray-700 mb-2"><span className="font-semibold">Price:</span> ${toy.price}</p>
          <p className="text-gray-700 mb-2"><span className="font-semibold">Rating:</span> {toy.rating} ⭐</p>
          <p className="text-gray-700 mb-2"><span className="font-semibold">Available:</span> {toy.availableQuantity} pcs</p>
          <p className="text-gray-700 leading-relaxed mt-4">{toy.description}</p>

          <button className="mt-6 w-full bg-blue-600 text-white font-bold py-3 rounded-lg hover:bg-blue-700 transition-colors text-xl">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
