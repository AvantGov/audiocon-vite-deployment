// comps 
import Leads from "../_layout/leads";

// depends 
import { useParams } from "react-router";

// data 
import { services } from "../../assets/data/services";
import Carousel from "../Home/carousel";

export default function ServicesShow() {

    const service = services.find(item => item.path === '/' + useParams().service); // TODO: improve this so i don't have to do '/' + .. 
    
    function makeBackgroundStyle () {
        return `bg-[url(${service.image})] bg-cover`
    }

    return (
        <div id="ServicesShow">
            <div className={`${makeBackgroundStyle()} bg-top`}>
                <h3 className="p-24 text-center font-bold text-5xl backdrop-blur-md bg-white/20">{service.title}</h3>
            </div>
            <div className="flex flex-row-reverse bg-primary-blue-400">
                <img
                    src={service.image}
                    className="w-1/3 object-cover"
                />
                <div className="p-16">
                    <div className="font-bold text-3xl italic">{service.content.lead}</div>
                    <ul className="p-12 list-disc">
                        {service.content.bullets.map((item, index) => {
                            return (
                                <li 
                                    key={`bullet_${index}`}
                                    className="p-4 text-xl italic"
                                >{item}</li>
                            )
                        })}
                    </ul>
                </div>
            </div>
            <div>
                <Carousel />
            </div>
            <div className={`${makeBackgroundStyle()} bg-bottom`}>
                <Leads props={{color: 'white'}}/>
            </div>
        </div>
    )
};