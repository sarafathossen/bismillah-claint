import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import useAuth from "../../Hooks/useAuth";

const BookNowPage = () => {
    const { state } = useLocation();
    const navigate = useNavigate();
    const product = state?.product;
    const axiosSecure = useAxiosSecure();
    const { user } = useAuth();

    const [quantity, setQuantity] = useState(1);

    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        location: "",
    });

    if (!product) {
        return (
            <div className="min-h-screen flex items-center justify-center text-red-500">
                No product selected
            </div>
        );
    }

    const totalPrice = product.discount_price * quantity;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handlePay = async () => {

        if (!user) {
            alert("Please login to continue payment");
            navigate("/login", { state: { from: "/book-now" } });
            return;
        }

        if (!formData.name || !formData.phone || !formData.location) {
            alert("Please fill all fields");
            return;
        }

        try {
            // 1️⃣ Create booking
            const bookingRes = await axiosSecure.post(
                "https://bismillah-tan.vercel.app/landing-page-booking",
                {
                    productId: product._id,
                    productName: product.name,
                    price: Number(product.discount_price),
                    quantity: Number(quantity),        
                    totalPrice: Number(totalPrice),    
                    customerName: formData.name,
                    phone: formData.phone,
                    location: formData.location,
                    email: user.email,
                }
            );


            const { bookingId, trackingId } = bookingRes.data;

            // 2️⃣ Create Stripe session
            const paymentRes = await axiosSecure.post(
                "https://bismillah-tan.vercel.app/payment-checkout-session",
                {
                    bookingId,
                    amount: totalPrice,
                    productName: product.name,
                    customerEmail: user.email,
                    trackingId,
                }
            );

            // 3️⃣ Redirect to Stripe
            window.location.href = paymentRes.data.url;

        } catch (error) {
            console.error("Payment Error:", error);
            alert("Payment failed. Please try again.");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-12 px-4">
            <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden grid md:grid-cols-2">

                {/* Product Section */}
                <div className="p-6 md:p-8 bg-gray-50">
                    <img
                        src="https://i.ibb.co.com/PG0Fcsnw/New-Project-46.jpg"
                        alt={product.name}
                        className="rounded-xl shadow-md mb-6"
                    />

                    <h2 className="text-2xl font-bold text-gray-800 mb-2">
                        {product.name}
                    </h2>

                    <p className="text-gray-600 leading-relaxed mb-4">
                        {product.description}
                    </p>

                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-3xl font-bold text-red-600">
                            {totalPrice}৳
                        </span>
                        <span className="line-through text-gray-400">
                            {product.price * quantity}৳
                        </span>
                    </div>

                    {/* Quantity Control */}
                    <div className="flex items-center gap-4">
                        <span className="text-gray-700 font-medium">Quantity:</span>

                        <div className="flex items-center border rounded-lg">
                            <button
                                onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                className="px-4 py-2 text-lg"
                            >
                                −
                            </button>
                            <span className="px-4 py-2 font-semibold">
                                {quantity}
                            </span>
                            <button
                                onClick={() => setQuantity(q => q + 1)}
                                className="px-4 py-2 text-lg"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <p className="mt-4 text-sm text-green-600 font-medium">
                        ✔ 100% Secure Payment <br />
                        ✔ Fast Confirmation <br />
                        ✔ Home Delivery Available
                    </p>
                </div>

                {/* Form Section */}
                <div className="p-6 md:p-10">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                        Book Your Order
                    </h3>

                    <div className="space-y-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            className="w-full px-4 py-3 border rounded-lg"
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="phone"
                            placeholder="Mobile Number"
                            className="w-full px-4 py-3 border rounded-lg"
                            onChange={handleChange}
                        />

                        <input
                            type="text"
                            name="location"
                            placeholder="Delivery Address"
                            className="w-full px-4 py-3 border rounded-lg"
                            onChange={handleChange}
                        />

                        <button
                            onClick={handlePay}
                            className="w-full mt-6 py-4 rounded-xl text-white text-lg font-semibold
                            bg-gradient-to-r from-primary to-red-500"
                        >
                            Pay {totalPrice}৳ Securely
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookNowPage;
