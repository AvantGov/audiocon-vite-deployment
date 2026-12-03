// depends 
import React, { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router';

// data
import { projects } from '../../assets/data/projects';
import CarouselCard from './carouselCard';


// TODO: make this just accept a set of projects to iterate through do i can use this in many places 
// TODO: make the accept a color option for the background .. or just make a background all tgoether? 
const slides = projects.slice(0,4);

export default function Carousel() {
    const trackRef = useRef(null);
    const [activeIndex, setActiveIndex] = useState(0);

    // Track scrolling metrics to see which card is dynamically centered
    const handleScroll = () => {
        if (!trackRef.current) return;

        const track = trackRef.current;
        const scrollPosition = track.scrollLeft;

        // Find individual card item layouts
        const slideItems = track.querySelectorAll('.carousel-slide');
        if (!slideItems.length) return;

        const slideWidth = slideItems[0].clientWidth;
        const gap = 16; // matching our 'gap-4' spacing constraint (16px)
        const cardStep = slideWidth + gap;

        // Determine current index based on structural horizontal offset
        const newIndex = Math.round(scrollPosition / cardStep);
        if (newIndex !== activeIndex && newIndex >= 0 && newIndex < slides.length) {
            setActiveIndex(newIndex);
        }
    };

    // Programmatically shift index focus step-by-step
    const changeSlide = (direction) => {
        if (!trackRef.current) return;

        const track = trackRef.current;
        const slideItems = track.querySelectorAll('.carousel-slide');
        if (!slideItems.length) return;

        const slideWidth = slideItems[0].clientWidth;
        const gap = 16;
        const cardStep = slideWidth + gap;

        const targetIndex = activeIndex + direction;

        // Boundary confirmation checks
        if (targetIndex >= 0 && targetIndex < slides.length) {
            track.scrollTo({
            left: targetIndex * cardStep,
            behavior: 'smooth',
            });
            setActiveIndex(targetIndex);
        }
    };

    const jumpToSlide = (index) => {
        if (!trackRef.current) return;

        const track = trackRef.current;
        const slideItems = track.querySelectorAll('.carousel-slide');
        if (!slideItems.length) return;

        const slideWidth = slideItems[0].clientWidth;
        const gap = 16;

        track.scrollTo({
            left: index * (slideWidth + gap),
            behavior: 'smooth',
        });
            setActiveIndex(index);
    };

    return (
        <div id='Carousel' className='x-full py-24 flex flex-col items-center bg-linear-to-b from-white/50 to-primary-blue-200'>
            <div className='w-3/4 p-8 flex items-center justify-between'>
                <h1 className='text-4xl font-bold bg-linear-to-r from-primary-blue-700 to-indigo-500 bg-clip-text text-transparent'>Featured Projects</h1>
                <Link 
                    to='/projects'
                    className='hover:scale-105 duration-200 ease-in-out hover:font-bold bg-linear-to-r from-primary-blue-700 to-indigo-500 bg-clip-text text-transparent'
                >View all projects →</Link>
            </div>

            <div id='Carousel' className="relative w-full mx-auto overflow-hidden py-8 group">
        
            {/* 1. Track Wrapper with Left/Right Structural Bleed Padding */}
            <div
                ref={trackRef}
                onScroll={handleScroll}
                className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth gap-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-[7.5%]"
            >
                {slides.map((slide, index) => {
                    const isFocused = activeIndex === index;
                    return (
                        <CarouselCard key={slide.key} props={{...slide, focus: isFocused}} />
                    );
                })}
            </div>

            {/* 2. Directional Arrow Controls */}
            <button
                onClick={() => changeSlide(-1)}
                disabled={activeIndex === 0}
                className={`absolute left-6 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    activeIndex === 0 ? 'opacity-0 pointer-events-none' : 'opacity-0 group-hover:opacity-100'
                }`}
                aria-label="Previous slide"
            >
            &#10094;
            </button>

            <button
                onClick={() => changeSlide(1)}
                disabled={activeIndex === slides.length - 1}
                className={`absolute right-6 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    activeIndex === slides.length - 1 ? 'opacity-0 pointer-events-none' : 'opacity-0 group-hover:opacity-100'
                }`}
                aria-label="Next slide"
            >
            &#10095;
            </button>

            {/* 3. Bottom Button Pagination Dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
                {slides.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => jumpToSlide(index)}
                        aria-label={`Go to slide ${index + 1}`}
                        className={`h-2.5 rounded-full transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                            activeIndex === index 
                            ? 'w-6 bg-gray-800' 
                            : 'w-2.5 bg-gray-300 hover:bg-gray-400'
                        }`}
                    />
                ))}
            </div>
            </div>
        </div>
    );
}

