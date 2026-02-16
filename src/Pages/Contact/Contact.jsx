import React from "react";

const Contact = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white px-4 sm:px-6 md:px-12 py-10">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-6 sm:p-10">

                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-700">
                        📞 Contact Bismillah
                    </h1>
                    <p className="mt-3 text-gray-600 text-sm sm:text-base md:text-lg">
                        We are always happy to hear from you
                    </p>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Contact Info */}
                    <div className="bg-emerald-50 rounded-2xl p-6 sm:p-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-emerald-700 mb-4">
                            🌙 Get in Touch
                        </h2>

                        <p className="text-gray-600 mb-6 text-sm sm:text-base leading-relaxed">
                            Have any questions about our Islamic products like Attar, Tasbih,
                            Prayer Caps or Prayer Mats?
                            Feel free to contact us anytime. We’re here to help you with care
                            and honesty.
                        </p>

                        <div className="space-y-4 text-gray-700 text-sm sm:text-base">
                            <p className="flex items-center gap-2">
                                📧 <span className="font-medium">Email:</span> hello.sarafat@gmail.com
                            </p>
                            <p className="flex items-center gap-2">
                                📞 <span className="font-medium">Phone:</span> +880 1750 187656
                            </p>
                            <p className="flex items-center gap-2">
                                📍 <span className="font-medium">Address:</span> Satkhira, Khulna, Bangladesh
                            </p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white border border-emerald-100 rounded-2xl p-6 sm:p-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-emerald-700 mb-4">
                            ✉️ Send Us a Message
                        </h2>

                        <form className="space-y-4">
                            <input
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-3 border rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />

                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full px-4 py-3 border rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            />

                            <textarea
                                rows="4"
                                placeholder="Your Message"
                                className="w-full px-4 py-3 border rounded-xl text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
                            ></textarea>

                            <button
                                type="submit"
                                className="w-full bg-emerald-600 text-white py-3 rounded-xl text-sm sm:text-base font-medium hover:bg-emerald-700 transition"
                            >
                                Send Message
                            </button>
                        </form>
                    </div>

                </div>

                {/* Footer Line */}
                <div className="text-center mt-10 border-t pt-6">
                    <p className="text-gray-600 text-sm sm:text-base">
                        <span className="font-medium text-emerald-700">Bismillah</span> —
                        Built on trust, faith, and quality.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Contact;
