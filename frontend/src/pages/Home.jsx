import React from 'react';
import Hero from '../components/Hero';

const Home = () => {
    return (
        <div>
            <Hero />
            <div className="container mx-auto px-4 py-16">
                <h2 className="text-3xl font-bold text-center text-text mb-12">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition">
                        <div className="text-4xl mb-4">☕</div>
                        <h3 className="text-xl font-semibold mb-2">Premium Beans</h3>
                        <p className="text-gray-600">Sourced from the best farms around the world for that perfect brew.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition">
                        <div className="text-4xl mb-4">🥐</div>
                        <h3 className="text-xl font-semibold mb-2">Fresh Pastries</h3>
                        <p className="text-gray-600">Baked daily in our kitchen to ensure maximum freshness and taste.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-md text-center hover:shadow-xl transition">
                        <div className="text-4xl mb-4">🚀</div>
                        <h3 className="text-xl font-semibold mb-2">Fast Delivery</h3>
                        <p className="text-gray-600">Get your coffee fix delivered hot and fresh in no time.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Home;
