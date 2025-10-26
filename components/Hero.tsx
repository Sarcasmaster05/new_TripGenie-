
import React from 'react';

interface HeroProps {
    onStartPlanning: () => void;
}

const Hero: React.FC<HeroProps> = ({ onStartPlanning }) => {
    return (
        <div className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white overflow-hidden">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute z-0 w-auto min-w-full min-h-full max-w-none filter blur-sm scale-110"
            >
                {/* A generic placeholder video link. Replace with a real video of India's beauty. */}
                <source src="https://assets.mixkit.co/videos/preview/mixkit-flying-over-a-path-among-the-forest-trees-32338-large.mp4" type="video/mp4" />
                Your browser does not support the video tag.
            </video>
            <div className="absolute inset-0 bg-black/40"></div>
            <div className="relative z-10 p-6 flex flex-col items-center">
                <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4" style={{ textShadow: '2px 2px 8px rgba(0,0,0,0.7)' }}>
                    Discover the Soul of India
                </h1>
                <p className="text-lg md:text-xl max-w-2xl mb-8" style={{ textShadow: '1px 1px 4px rgba(0,0,0,0.7)' }}>
                    Let our AI craft your perfect Indian adventure. Personalized itineraries, hidden gems, and unforgettable experiences await.
                </p>
                <button
                    onClick={onStartPlanning}
                    className="px-8 py-4 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xl rounded-full shadow-lg transform hover:scale-105 transition-all duration-300 ease-in-out"
                >
                    Start Planning Your Trip
                </button>
            </div>
        </div>
    );
};

export default Hero;
