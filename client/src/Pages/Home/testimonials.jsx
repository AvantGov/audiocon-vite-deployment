// classes
import Testimonial from "../../Models/data/Testimonial";

const testimonials = [
    new Testimonial({
        key: 'testimonial_1',
        image: '/hero.jpg',
        title: 'Something Title',
        content: '\"I would not look any further than Audio Contractors; they bring the complete package from the design stage, to the installation, to the customer service.\"',
        attribution: 'James T. Smith',
        params: [],
    }),
    new Testimonial({
        key: 'testimonial_2',
        image: '/hero.jpg',
        title: 'A Longer Title to Fill the Space',
        content: '\"[They] had me practice accessing all 4 devices to make sure I understood how to get to each ones, and what settings needed to change to get there.\"',
        attribution: 'James T. Smith',
        params: [],
    }),
    new Testimonial({
        key: 'testimonial_3',
        image: '/hero.jpg',
        title: 'The Long Title That Will Break the Line Break in the Line',
        content: '\"I\'ve been a regular customer of Audio Contractors for nearly twenty years. I can honestly say that I\'ve never had a negative experience.\"',
        attribution: 'James T. Smith',
        params: [],
    }),
];

export default function Testimonials() {

    return(
        <div 
            id="Testimonials"
            className="flex flex-col gap-y-32 py-8 bg-linear-to-b from-white from-1% to-primary-blue-200"
        >
            {testimonials.map((item, index) => {
                
                let orient = index%2 === 0
                
                {/* ! don't change the classes her for the fade, they have to be written this way */}
                function makeGradient () {
                    return orient 
                        ? '[mask-image:linear-gradient(to_left,white_90%,transparent_100%),linear-gradient(to_bottom,transparent_0%,white_15%,white_90%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]'
                        : '[mask-image:linear-gradient(to_right,white_90%,transparent_100%),linear-gradient(to_bottom,transparent_0%,white_15%,white_90%,transparent_100%)] [mask-composite:intersect] [-webkit-mask-composite:source-in]'
                }

                return (
                    <div 
                        key={item.key} 
                        id={item.key}
                        className={`group flex ${orient ? 'flex-row-reverse' : ''} overflow-hidden text-primary-blue-700`}
                    >
                        <div className="w-3/5 h-dvh overflow-hidden">
                            <div
                                style={{backgroundImage: `url(${item.image})`}}
                                className={`w-full h-full bg-cover ${makeGradient()} group-hover:scale-110 duration-1000 ease-in-out`}
                            ></div>
                        </div>
                        <div className="w-2/5 my-auto p-8 flex flex-col gap-y-12 items-center">
                            <h1 className="w-full text-left text-4xl font-light">{item.title !== '' ? item.title : ''}</h1>
                            <div className="w-full text-left text-2xl font-bold text-gray-700">{item.content}</div>
                            <div className="w-full text-right">{item.attribution}</div>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}