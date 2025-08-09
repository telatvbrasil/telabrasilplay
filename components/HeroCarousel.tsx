import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { MediaItem } from '../context/MediaContext';
import { PlayIcon } from './icons/PlayIcon';
import { ChevronLeftIcon } from './icons/ChevronLeftIcon';
import { ChevronRightIcon } from './icons/ChevronRightIcon';

interface HeroCarouselProps {
    items: MediaItem[];
}

const HeroCarousel: React.FC<HeroCarouselProps> = ({ items }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const goToPrevious = useCallback(() => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? items.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, items]);

    const goToNext = useCallback(() => {
        const isLastSlide = currentIndex === items.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, items]);

    const goToSlide = (slideIndex: number) => {
        setCurrentIndex(slideIndex);
    };

    useEffect(() => {
        if (items.length <= 1) return;
        const timer = setTimeout(goToNext, 7000); // Auto-play every 7 seconds
        return () => clearTimeout(timer);
    }, [currentIndex, items, goToNext]);

    if (!items || items.length === 0) {
        return null;
    }

    const currentItem = items[currentIndex];

    return (
        <div className="relative h-[60vh] -mt-20 group">
            {/* Slides container */}
            <div className="w-full h-full relative">
                {items.map((item, index) => (
                    <div
                        key={item.id}
                        className={`absolute top-0 left-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                            index === currentIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                    >
                        <img
                            src={item.heroImageUrl}
                            alt={item.title}
                            className="w-full h-full object-cover"
                        />
                         <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/50 to-transparent"></div>
                    </div>
                ))}
            </div>

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 p-4 md:p-12 max-w-2xl">
                <h1 className="text-4xl md:text-6xl font-black text-white drop-shadow-lg">
                    {currentItem.title}
                </h1>
                <p className="text-gray-200 mt-4 text-sm md:text-base drop-shadow-md line-clamp-3">
                    {currentItem.description}
                </p>
                <Link
                    to={`/media/${currentItem.id}`}
                    className="mt-6 inline-flex items-center gap-2 py-3 px-8 bg-brand-accent text-black font-bold rounded-lg shadow-lg hover:bg-brand-accent-hover transform hover:scale-105 transition-all"
                >
                    <PlayIcon className="h-6 w-6" />
                    <span>Assistir Agora</span>
                </Link>
            </div>

            {/* Navigation Arrows */}
            {items.length > 1 && (
                <>
                    <button
                        onClick={goToPrevious}
                        className="absolute top-1/2 left-4 -translate-y-1/2 z-10 p-2 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
                        aria-label="Previous slide"
                    >
                        <ChevronLeftIcon className="h-8 w-8 text-white"/>
                    </button>
                    <button
                        onClick={goToNext}
                        className="absolute top-1/2 right-4 -translate-y-1/2 z-10 p-2 bg-black/30 rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
                        aria-label="Next slide"
                    >
                        <ChevronRightIcon className="h-8 w-8 text-white"/>
                    </button>
                </>
            )}

            {/* Dot Indicators */}
            {items.length > 1 && (
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex space-x-2">
                    {items.map((_, slideIndex) => (
                        <button
                            key={slideIndex}
                            onClick={() => goToSlide(slideIndex)}
                            className={`h-2 rounded-full transition-all duration-300 ${
                                slideIndex === currentIndex ? 'w-6 bg-brand-accent' : 'w-2 bg-white/50 hover:bg-white'
                            }`}
                            aria-label={`Go to slide ${slideIndex + 1}`}
                        ></button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default HeroCarousel;
