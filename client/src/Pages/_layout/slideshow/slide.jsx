// A single slideshow image; `focus` is true for the slide currently centered in the track
export default function Slide({ src, focus }) {
    return (
        <div
            className={`group carousel-slide shrink-0 w-[85%] aspect-video flex flex-col items-start justify-between snap-center rounded-2xl transition-all duration-500 ease-out select-none transform ${focus ? 'scale-100 opacity-100 blur-none shadow-xl' : 'scale-95 opacity-60 blur-[3px] pointer-events-none'}`}
        >
            <div
                style={{ backgroundImage: `url(${src})` }}
                className="group-hover:scale-x-100 duration-500 w-full h-full rounded-t-xl bg-center bg-cover"
            />
        </div>
    );
}
