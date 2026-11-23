import { Link } from "react-router";
import toKebabCase from "../../utils/text/toKebabCase";

export default function CarouselCard (props) {
    const data = props.props;

    function makeDateString () {
        return data.date.toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric',
        })
    }

    return (
        <div 
            id={`carouselCard_${data.key}`}
            key={data.key}
            style={{ backgroundImage: `url(${data.hero})`}}
            className={`group carousel-slide shrink-0 w-[85%] aspect-video flex flex-col items-start justify-between snap-center border-white/70 text-white text-3xl font-bold rounded-2xl transition-all duration-500 ease-out select-none transform bg-cover ${data.focus ? 'scale-100 opacity-100 blur-none shadow-xl' : 'scale-95 opacity-60 blur-[3px] pointer-events-none'}`}
        >
            <div></div>
            <div className="w-full h-1/3 p-8 flex flex-col justify-around items-start backdrop-blur-xl text-white/80 rounded-b-xl">
                <div className="flex flex-col gap-4">
                    <h3 className="text-5xl">{data.title}</h3>
                    <div className="font-md font-normal text-lg">{data.location} | {makeDateString()}</div>
                </div>
                <Link 
                    to={`/projects/${toKebabCase(data.title)}`}
                    className="text-right w-full hover:underline"
                >View Project →</Link>
            </div>
        </div>
    )
}