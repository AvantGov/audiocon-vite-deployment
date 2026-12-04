// depends 
import { Link, Navigate, useParams } from "react-router";

// data
import { services } from "../../assets/data/services" ;

// utils 
import toKebabCase from "../../utils/text/toKebabCase";
import kebabToTitleCase from "../../utils/text/kebabToTitleCase";


export default function CategoryServicesIndex() {

    const layout = {
        key: 'Residential',
        list: services.filter((item) => item.category === kebabToTitleCase(useParams().category))
    };

    if (layout.list.length === 0) {
        return <Navigate to="/404" replace />;
    }

    return (
        <div
            id="ServicesIndex"
            className=""
        >    
            <div 
                key={layout.key}
                className="bg-primary-blue-300 shadow-2xl shadow-white/10"
            >
                
                <div className="flex items-center justify-between px-8 py-24 text-5xl bg-white/10 shadow-white/10 shadow-lg">
                    <h1 className="font-bold text-shadow-black/50 text-shadow-xs">{kebabToTitleCase(useParams().category)} Services</h1>
                </div>
                
                <div className="">
                    <div className="flex flex-col space-y-16 py-12 px-8">
                        {layout.list.map((item) => {
                            return (
                            
                                <Link
                                    key={item.key}
                                    to={`${item.path}`} 
                                    className="group py-6 flex items-center gap-4 transition-all duration-300 ease-in-out"
                                >    
                                    
                                    <span className="h-8 w-1.5 rounded-full bg-white group-hover:bg-indigo-600 group-hover:h-10 shadow-[0_0_12px_var(--color-primary-blue-400)] transition-all duration-300" />
                                    
                                    
                                    <h3 className="text-4xl font-bold tracking-tight text-white group-hover:translate-x-2 text-shadow-black/50 text-shadow-xs transition-all duration-300">
                                        {item.title}
                                    </h3>

                                    
                                    <div className="h-px flex-1 bg-gradient-to-r from-white/25 via-white/10 to-transparent group-hover:from-white/70 group-hover:via-white/20 ml-2 transition-all duration-300" />

                                    
                                    <span className="text-2xl opacity-0 -translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                                        &#10095;
                                    </span>
                                </Link>

                            )
                    })}
                    </div>
                </div>
            </div>

        </div>
    )
};



                                // <Link
                                //     key={item.key}
                                //     to={`${item.path}`} 
                                //     className="group/link flex item-center justify-between text-3xl p-12 text-shadow-black/50 text-shadow-xs"
                                // >
                                //     <span className="group-hover/link:underline">{item.title}</span>
                                //     <span className="opacity-0 group-hover/link:opacity-100 duration-500">&#10095;</span>
                                // </Link>