// depends
import { useState } from "react";

// Image with a fixed-size frame + skeleton so layout never shifts while loading.
// `className` sizes the FRAME (give it an aspect-* or h-* so it has a height);
// `imgClassName` styles the image itself (object-position, hover transforms, etc).
// Keyed on src so loading state resets cleanly when the image changes.
export default function LazyImage(props) {
    return <LazyImageInner key={props.src} {...props} />;
}

function LazyImageInner({ src, alt = "", className = "", imgClassName = "", eager = false }) {
    const [loaded, setLoaded] = useState(false);
    const [error, setError] = useState(false);

    // cached images can finish before React attaches onLoad, so check on mount
    const checkComplete = (img) => {
        if (img && img.complete && img.naturalWidth > 0) setLoaded(true);
    };

    return (
        <div className={`relative overflow-hidden bg-primary-blue-900 ${className}`}>
            {!loaded && <div aria-hidden="true" className="absolute inset-0 animate-pulse bg-white/10" />}

            {!error && (
                <img
                    ref={checkComplete}
                    src={src}
                    alt={alt}
                    loading={eager ? "eager" : "lazy"}
                    fetchPriority={eager ? "high" : "auto"}
                    decoding="async"
                    onLoad={() => setLoaded(true)}
                    onError={() => setError(true)}
                    className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"} ${imgClassName}`}
                />
            )}
        </div>
    );
}
