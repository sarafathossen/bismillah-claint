import React, { useEffect, useState, useContext } from "react";
import Banner from "../Banner/Banner";
import Brands from "../Brands/Brands";
import Reviews from "../Reviews/Reviews";
import Covarage from "../../Covarage/Covarage";
import { Link } from "react-router";
import Loading from "../../Loading/Loading";
import { CartContext } from "../../../Contexts/CartContex/CartContex";

const reviewsPrommise = fetch("/reviews.json").then(res => res.json());

const Home = () => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [added, setAdded] = useState(false);

    const { addToCart } = useContext(CartContext);

    useEffect(() => {
        fetch("https://bismillah-tan.vercel.app/products/")
            .then(res => {
                if (!res.ok) throw new Error("Failed to fetch product");
                return res.json();
            })
            .then(data => {
                const productData = data?.[0]?.products?.[0];
                setProduct(productData);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError("Failed to load product");
                setLoading(false);
            });
    }, []);

    const handleAddToCart = () => {
        addToCart(product);
        setAdded(true);
    };

    if (loading) return <Loading />;
    if (error) return <p className="text-center text-red-500">{error}</p>;

    return (
        <div className="overflow-x-hidden">
            <Banner />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4 sm:px-6 max-w-7xl mx-auto mt-8">
                
                {/* Text Content */}
                <div>
                    <h2 className="text-xl sm:text-2xl font-bold mb-2">{product.name}</h2>
                    <p className="text-gray-600 mb-4 text-sm sm:text-base">
                        {product.description}
                    </p>

                    <div className="text-sm sm:text-base space-y-1">
                        <p><strong>Color:</strong> {product.color}</p>
                        <p><strong>Size:</strong> {product.size}</p>
                        <p><strong>Material:</strong> {product.material}</p>
                    </div>

                    <ul className="list-disc pl-5 my-4 text-sm sm:text-base">
                        {product.features.map((feature, index) => (
                            <li key={index}>{feature}</li>
                        ))}
                    </ul>

                    <h2 className="text-2xl sm:text-3xl font-bold mb-4">
                        <span className="text-red-600">{product.discount_price} BDT</span>
                        <span className="text-gray-400 line-through text-sm sm:text-lg ml-2">
                            {product.price} BDT
                        </span>
                    </h2>

                    {/* Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 mt-4">
                        <Link
                            to="/book-now"
                            state={{ product }}
                            className="px-5 py-2 text-sm rounded-full border border-gray-400 hover:bg-black hover:text-white transition text-center"
                        >
                            Book Now
                        </Link>

                        <button
                            onClick={handleAddToCart}
                            disabled={added}
                            className="px-5 py-2 text-sm rounded-full border border-gray-400 hover:bg-black hover:text-white transition disabled:opacity-60"
                        >
                            {added ? "Added" : "Add to Cart"}
                        </button>
                    </div>
                </div>

                {/* Image */}
                <div className="flex justify-center">
                    <img
                        src="https://i.ibb.co.com/PG0Fcsnw/New-Project-46.jpg"
                        alt={product.name}
                        className="rounded-xl h-[500px] shadow-md w-full max-w-md lg:max-w-full"
                    />
                </div>
            </div>

            <div className="my-10 px-4">
                <Brands />
            </div>

            <Reviews reviewsPrommise={reviewsPrommise} />

            <div className="my-10 px-4">
                <div className="border rounded-2xl p-4">
                    <Covarage />
                </div>
            </div>
        </div>
    );
};

export default Home;
