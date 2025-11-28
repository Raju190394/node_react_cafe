import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative bg-background h-[500px] flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center"></div>
            <div className="relative z-10 text-center px-4">
                <h1 className="text-5xl md:text-6xl font-bold text-text mb-6">
                    Sip, Savor, <span className="text-primary">Repeat.</span>
                </h1>
                <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
                    Experience the finest coffee and freshly baked treats delivered right to your table or doorstep.
                </p>
                <Link to="/menu" className="bg-primary text-white text-lg px-8 py-3 rounded-full hover:bg-secondary transition shadow-lg transform hover:scale-105 inline-block">
                    Order Now
                </Link>
            </div>
        </div>
    );
};

export default Hero;
