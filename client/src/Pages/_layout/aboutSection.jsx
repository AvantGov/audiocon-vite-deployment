import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function AboutSection({ item, orient, makeGradient }) {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(
                ([entry]) => {
                    // Triggers true when 50% of the section is visible in the viewport
                    setInView(entry.isIntersecting);
                },
                {
                    threshold: 0.5, // Adjust between 0.1 (early trigger) and 0.8 (almost full view)
                },
        );

        const currentRef = sectionRef.current;
        
        if (currentRef) observer.observe(currentRef);

        return () => {
            if (currentRef) observer.unobserve(currentRef);
        };
    }, []);

  return (
        <div
            ref={sectionRef}
            id={item.key}
            className={`group flex ${
                orient ? "flex-row-reverse" : ""
            } overflow-hidden`}
        >

        <div className="w-3/5 h-dvh overflow-hidden">
            <div
                style={{ backgroundImage: `url(${item.image})` }}
                className={`w-full h-full bg-cover ${makeGradient()} ${ inView ? "scale-110" : "scale-100"} group-hover:scale-110 transition-transform duration-1000 ease-in-out`}
            />
        </div>

        <div className="w-2/5 my-auto p-8 flex flex-col gap-y-8">
            {item.title !== "" && (
                <h1 className="w-full text-left text-4xl font-light bg-linear-to-r from-primary-blue-700 to-indigo-500 bg-clip-text text-transparent shadow-black text-shadow-sm">
                    {item.title}
                </h1>
            )}

            {item.content.map((paragraph, index) => (
                <div
                    key={`about_content_${index}`}
                    className="w-full text-left text-xl text-primary-blue-700/80 shadow-black text-shadow-sm"
                >
                    {paragraph}
                </div>
            ))}

            <Link
                to={item.link.path}
                className="text-primary-blue-700/80 font-bold hover:scale-105 duration-200 text-right shadow-black text-shadow-sm"
            >
                {item.link.text} &#x2192;
            </Link>
        </div>
    </div>
  );
}
