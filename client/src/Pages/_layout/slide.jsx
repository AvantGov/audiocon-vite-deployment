export default function Slide (props) {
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
            className={`group carousel-slide shrink-0 w-[85%] aspect-video flex flex-col items-start justify-between snap-center rounded-2xl transition-all duration-500 ease-out select-none transform ${data.focus ? 'scale-100 opacity-100 blur-none shadow-xl' : 'scale-95 opacity-60 blur-[3px] pointer-events-none'}`}
        >
            <div className={`group-hover:scale-x-100 duration-500 w-full h-full rounded-t-xl bg-[url(/hero.jpg)] bg-center bg-cover`}></div>
            
        </div>
    )
}