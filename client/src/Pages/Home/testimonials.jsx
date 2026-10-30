// depends 

// css 

export default function Testimonials() {

    return(
        <section id="Testimonials" className="w-full relative isolate overflow-hidden bg-linear-to-b from-black from-1% to-primary-blue-400 px-12 lg:px-24 py-24 sm:py-32">
        <div className="mx-auto mt-5 grid grid-col-1 lg:grid-cols-2 gap-1 lg:gap-8 items-center">
            <figure className="w-full mt-5 lg:mt-10 bg-black/70 p-8 rounded-2xl">
            <blockquote className="text-center text-xl/8 font-semibold text-white sm:text-2xl/9">
                <p>
                "I would not look any further than Audio Contractors; they bring the complete package from the design stage, to the installation, to the customer service."
                </p>
            </blockquote>
            <figcaption className="mt-10 hidden md:block">
                <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                <div className="font-semibold text-white">Judith Black</div>
                <svg width={3} height={3} viewBox="0 0 2 2" aria-hidden="true" className="fill-white">
                    <circle r={1} cx={1} cy={1} />
                </svg>
                <div className="text-white/80">CEO of Workcation</div>
                </div>
            </figcaption>
            </figure>

            <figure className="w-full mt-5 lg:mt-10 bg-black/70 p-8 rounded-2xl">
            <blockquote className="text-center text-xl/8 font-semibold text-white sm:text-2xl/9">
                <p>
                "[They] had me practice accessing all 4 devices to make sure I understood how to get to each ones, and what settings needed to change to get there."
                </p>
            </blockquote>
            <figcaption className="mt-10 hidden md:block">
                <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                <div className="font-semibold text-white">Judith Black</div>
                <svg width={3} height={3} viewBox="0 0 2 2" aria-hidden="true" className="fill-white">
                    <circle r={1} cx={1} cy={1} />
                </svg>
                <div className="text-white/80">CEO of Workcation</div>
                </div>
            </figcaption>
            </figure>

            <figure className="w-full mt-5 lg:mt-10 bg-black/70 p-8 rounded-2xl">
            <blockquote className="text-center text-xl/8 font-semibold text-white sm:text-2xl/9">
                <p>
                "I've been a regular customer of Audio Contractors for nearly twenty years. I can honestly say that I've never had a negative experience."
                </p>
            </blockquote>
            <figcaption className="mt-10 hidden md:block">
                <div className="mt-4 flex items-center justify-center space-x-3 text-base">
                <div className="font-semibold text-white">Judith Black</div>
                <svg width={3} height={3} viewBox="0 0 2 2" aria-hidden="true" className="fill-white">
                    <circle r={1} cx={1} cy={1} />
                </svg>
                <div className="text-white/80">CEO of Workcation</div>
                </div>
            </figcaption>
            </figure>
            <div className="w-full h-full lg:h-1/4 flex items-center justify-center mt-10 bg-black/70 text-white p-4 rounded-2xl font-bold italic text-3xl text-center border-2 border-transparent transition duration-250 hover:text-black/70 hover:border-black/70 hover:bg-transparent">
            <a href="http://www.google.com/" target="_blank" rel="noopenner referrer">
            Read Our Reviews &#x2192;
            </a>
            </div>
        </div>
        </section>
    )
}