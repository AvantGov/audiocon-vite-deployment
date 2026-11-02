import { Link } from "react-router";

export default function CarouselCard (props) {
    const data = props.props;

    function makeBackgroundStyle () {
        // console.log(`bg-[url("https://dog.ceo/api/${data.hero}")]]}`)
        return `bg-[url("https://dog.ceo/api/${data.hero}")]]}`
    }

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
            className={`group carousel-slide shrink-0 w-[85%] aspect-video flex flex-col items-start justify-between snap-center border-2 border-white/70 text-white text-3xl font-bold rounded-2xl transition-all duration-500 ease-out select-none transform ${data.focus ? 'scale-100 opacity-100 blur-none shadow-xl' : 'scale-95 opacity-60 blur-[3px] pointer-events-none'}`}
        >
            <div className={`group-hover:scale-x-100 duration-500 w-full h-1/2 rounded-t-xl bg-[url(/hero.jpg)] bg-center bg-cover`}></div>
            <div className="w-full h-1/2 p-8 flex flex-col justify-around items-start bg-black text-primary-blue-300/80 rounded-b-3xl">
                <div className="flex flex-col gap-4">
                    <h3 className="text-5xl">{data.title}</h3>
                    <div className="font-md font-normal text-lg">{data.location} | {makeDateString()}</div>
                </div>
                <Link 
                    to={`project/projec_id`}
                    className="text-right w-full hover:underline"
                >View Project →</Link>
            </div>
        </div>
    )
}