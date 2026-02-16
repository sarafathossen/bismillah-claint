import React from "react";

const About = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white px-4 sm:px-6 md:px-12 py-10">
            <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xl p-6 sm:p-10">

                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-emerald-700">
                        🌙 Bismillah
                    </h1>
                    <p className="mt-3 text-gray-600 text-sm sm:text-base md:text-lg">
                        An Islamic Lifestyle Store Inspired by Faith & Purity
                    </p>
                </div>

                {/* Intro */}
                <p className="text-center text-gray-700 leading-relaxed mb-12 text-sm sm:text-base md:text-lg">
                    <span className="font-semibold text-emerald-600">Bismillah</span> is a
                    trusted Islamic online store offering premium quality
                    <span className="font-medium">
                        {" "}Attar, Tasbih, Prayer Caps and Prayer Mats
                    </span>.
                    Our mission is to bring barakah into your daily life and worship.
                </p>

                {/* Products Section */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                    {[
                        { icon: "🌸", title: "Attar", desc: "Long-lasting & Sunnah-inspired fragrances" },
                        { icon: "📿", title: "Tasbih", desc: "Comfortable and premium quality tasbih" },
                        { icon: "🧢", title: "Prayer Caps", desc: "Perfect for Salah and daily wear" },
                        { icon: "🕌", title: "Prayer Mats", desc: "Soft, elegant and comfortable prayer mats" },
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="text-center bg-emerald-50 rounded-2xl p-6 hover:shadow-lg transition"
                        >
                            <div className="text-4xl mb-3">{item.icon}</div>
                            <h3 className="font-semibold text-emerald-700 text-lg mb-1">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Mission & Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-white border border-emerald-100 rounded-2xl p-6">
                        <h2 className="text-xl md:text-2xl font-semibold text-emerald-700 mb-3">
                            🎯 Our Mission
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                            To provide authentic, halal and high-quality Islamic products that
                            support worship and reflect Islamic values in everyday life.
                        </p>
                    </div>

                    <div className="bg-white border border-emerald-100 rounded-2xl p-6">
                        <h2 className="text-xl md:text-2xl font-semibold text-emerald-700 mb-3">
                            🌟 Our Vision
                        </h2>
                        <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                            To become a trusted and beloved Islamic brand by spreading faith,
                            simplicity, and excellence through our products.
                        </p>
                    </div>
                </div>

                {/* Why Choose Us */}
                <div className="mb-10">
                    <h2 className="text-xl md:text-2xl font-semibold text-emerald-700 mb-4">
                        💚 Why Choose Bismillah?
                    </h2>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-gray-600 text-sm sm:text-base">
                        <li>✔ 100% authentic and quality-checked products</li>
                        <li>✔ Business guided by Islamic values</li>
                        <li>✔ Affordable pricing</li>
                        <li>✔ Careful and secure packaging</li>
                    </ul>
                </div>

                {/* Closing */}
                <div className="text-center border-t pt-6">
                    <p className="text-gray-600 text-sm sm:text-base">
                        <span className="font-medium text-emerald-700">Bismillah</span> —
                        Your trusted companion in worship and Islamic lifestyle.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default About;
