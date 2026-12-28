// depends
import { Link, Navigate, useParams } from "react-router";

// comps
import Leads from "../_layout/leads";
import Carousel from "../Home/carousel";

// data
import { services } from "../../assets/data/services";
import { projects } from "../../assets/data/projects";


export default function ServiceShow() {
    const { service: servicePath, category } = useParams();
    const service = services.find(item => item.path === servicePath);

    // Immediately redirect before rendering any service content
    if (!service) {
        return <Navigate to="/404" replace />;
    }

    const relatedProjects = projects.filter(project =>
        project.tags?.some(tag => tag?.path === service.path)
    );

    return (
        <div id="serviceShow" className="bg-primary-blue-800">

            {/* hero */}
            <div
                style={{ backgroundImage: `url(${service.image})` }}
                className="bg-center bg-cover"
            >
                <div className="px-6 py-16 md:px-16 md:py-32 backdrop-blur-sm bg-black/50">
                    <nav className="mb-8 text-lg">
                        <Link to="/services" className="hover:underline">Services</Link>
                        <span className="px-2">/</span>
                        <Link to={`/services/${category}`} className="hover:underline capitalize">
                            {category.replaceAll('-', ' ')}
                        </Link>
                    </nav>
                    <h1 className="font-bold text-4xl md:text-6xl text-shadow-black/50 text-shadow-xs">{service.title}</h1>
                    <p className="mt-6 max-w-3xl text-xl md:text-2xl italic">{service.content.lead}</p>
                </div>
            </div>

            <div className="py-16 px-16 flex flex-col gap-6 bg-primary-blue-800">
                
                    {service.content.bullets.map((item, index) => (
                        <div
                            key={`bullet_${index}`}
                            className="w-3/4 text-xl"
                        >
                            <span>{item}</span>
                        </div>
                    ))}

            </div>

            
            {relatedProjects.length > 0 && (
                <div>
                    <Carousel slides={relatedProjects} />
                </div>
            )}

            {/* leads */}
            <div
                style={{ backgroundImage: `url(${service.image})` }}
                className="bg-bottom bg-cover"
            >
                <Leads />
            </div>
        </div>
    )
};
