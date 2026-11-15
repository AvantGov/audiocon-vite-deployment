// depends
import { useState, useEffect } from 'react';

// comps
import FeaturedBrand from './featuredBrand';

export default function FeaturedBrandContainer(props) {
  const [activeIndex, setActiveIndex] = useState(0);

  const slides = [];
  
  props.props.map((item) => slides.push(
    <FeaturedBrand props={item} />
  ))

  useEffect(() => {
    // Change slide every interval
    const timer = setInterval(() => {
      setActiveIndex((prevIndex) => (prevIndex + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    /* Grid container stacks all children in the exact same cell */
    <div className="grid grid-cols-1 grid-rows-1 mx-auto">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`col-start-1 row-start-1 transition-opacity duration-1000 ease-in-out ${
            index === activeIndex
              ? 'opacity-100 z-10'
              : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {slide}
        </div>
      ))}
    </div>
  );
}
