// depends 
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";

// data
import { services } from "../../assets/data/services" ;

// utils 
import toKebabCase from "../../utils/text/toKebabCase";
import kebabToTitleCase from "../../utils/text/kebabToTitleCase";


export default function CategoryServicesIndex() {
    const navigate = useNavigate();

    const layout = {
        key: 'Residential',
        list: services.filter((item) => item.category === kebabToTitleCase(useParams().category))
    };

    
    // TODO: this isn't a great solution bc it flashes but it works for now at least 
    useEffect(() => {
        if (layout.list.length === 0) {
            console.log('the fuck')
            navigate('/not-found')
        }
    }, [])

    return (
        <div
            id="ServicesIndex"
            className=""
        >

            <div className="h-100 bg-[url(/hero.jpg)] bg-black/85 bg-center bg-cover bg-blend-overlay flex flex-col justify-center items-start px-4 font-bold text-3xl lg:px-36">
                <p className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80">Our approach to Residential, Commercial, & Pro AV consultation is personalized from start to finish. Our sales experts handle the design, installation, and on-going service; while our technicians physically install and support your system. Our team works tirelessly to make sure customers know their system starting day one, and beyond. We are commited to empowering customers to own their system through collaborative design and on-site orientation, in order to create a life-changing experience.</p>
                <p className="italic mt-6 text-sm/6 lg:text-lg/8 text-white/80">We work with a constantly-growing list of vendors to offer products for end-to-end solutions that meet goals & budget alike. Distributed home or office audio, lighting control, surveillance systems, infrastructure prewire, networking, home theaters ... the list is just getting started.</p>
            </div>
    
            <div 
                key={layout.key}
                className="bg-white/10 shadow-2xl shadow-white/10"
            >
                
                <div className="flex items-center justify-between px-12 py-24 text-5xl">
                    <h1 className="font-bold">{kebabToTitleCase(useParams().category)} Services</h1>
                </div>
                
                <div className="">
                    <div className="flex flex-col">
                        {layout.list.map((item) => {
                            return (
                                <Link
                                    key={item.key}
                                    to={`${item.path}`} 
                                    className="group/link flex item-center justify-between text-3xl p-12 hover:bg-white/10 duration-500"
                                >
                                    <span className="group-hover/link:underline">{item.title}</span>
                                    <span className="opacity-0 group-hover/link:opacity-100 duration-500">&#10095;</span>
                                </Link>
                            )
                    })}
                    </div>
                </div>
            </div>

        </div>
    )
};

