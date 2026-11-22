// depends 
import { Navigate } from "react-router";

// comps 
import Leads from "../_layout/leads";
import Carousel from "../Home/carousel";

// depends 
import { Link, useParams } from "react-router";

// data 
import { services } from "../../assets/data/services";


export default function ServiceShow() {

    // todo: make the page redirect to 404 or home or something when there isn't a service found

    const service = services.find(item => item.path === useParams().service);
    const category = useParams().category;

    // Immediately redirect before rendering any service content
    if (!service) {
        return <Navigate to="/404" replace />;
    }

    return (
        <div id="serviceShow">
            <div 
                style={{backgroundImage: `url(${service.image})`}}
                className='bg-center bg-cover'
            >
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
            <div className="p-16 text-center hover:bg-primary-blue-700 duration-300 ease-in-out">
                <Link 
                    to={`/services/${category}`}
                    className="text-3xl font-bold"
                >&#x2039; Return to Services</Link>
            </div>
            <div
                style={{backgroundImage: `url(${service.image})`}} 
                className='bg-bottom bg-cover'
            >
                <Leads props={{color: 'white'}}/>
            </div>
        </div>
    )
};