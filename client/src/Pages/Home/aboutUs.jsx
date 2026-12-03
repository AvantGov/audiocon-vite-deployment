// depends 
import {Link} from 'react-router';
import Testimonial from '../../Models/data/Testimonial';

// data 
import { about } from '../../assets/data/about';


export default function AboutUs() {

    return(
        <div 
            id="AboutUs"
            className="flex flex-col gap-y-32 py-8 bg-white/50"
        >
            {about.map((item, index) => {
                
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
                        className={`group flex ${orient ? 'flex-row-reverse' : ''} overflow-hidden`}
                    >
                        <div className="w-3/5 h-dvh overflow-hidden">
                            <div
                                style={{backgroundImage: `url(${item.image})`}}
                                className={`w-full h-full bg-cover ${makeGradient()} group-hover:scale-110 duration-1000 ease-in-out`}
                            ></div>
                        </div>
                        <div className="w-2/5 my-auto p-8 flex flex-col gap-y-8">
                            <h1 className="w-full text-left text-4xl font-light bg-linear-to-r from-primary-blue-700 to-indigo-500 bg-clip-text text-transparent shadow-black text-shadow-sm">{item.title !== '' ? item.title : ''}</h1>
                            
                            {item.content.map((item, index) => { 
                                return <div key={`about_content_${index}`} className="w-full text-left text-xl text-primary-blue-700/80 shadow-black text-shadow-sm">{item}</div>
                            })}

                            <Link to={item.link.path} className='text-primary-blue-700/80 font-bold hover:scale-105 duration-200 text-right shadow-black text-shadow-sm'>
                                {item.link.text} &#x2192;
                            </Link>
                        </div>
                    </div>
                )
            })}
        </div>
    )
}