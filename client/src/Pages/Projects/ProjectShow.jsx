// depends 
import { useParams, Navigate, Link } from "react-router"

// data 
import { projects } from "../../assets/data/projects";
import { brands } from "../../assets/data/brands";


// comps 
import Slideshow from "../_layout/slideshow/slideshow";
import Leads from "../_layout/leads";

// util 
import toKebabCase from "../../utils/text/toKebabCase";
import { makeDateString } from "../../utils/text/makeDateString";


export default function ProjectShow () {

    // Hooks must run unconditionally at the top level of the component
    const { project_id } = useParams();

    // find project from url params
    const project = projects.find((item) => toKebabCase(item.title) === project_id);

    // Immediately redirect before rendering any content if not found
    if (!project) {
        return <Navigate to="/404" replace />;
    }

    // load brands for project; unknown brand keys are skipped so they can't crash the render
    const projectBrands = project.brands
        .map((key) => brands.find((dataItem) => dataItem.key === key))
        .filter(Boolean);

    return (
        <div id="ProjectShow" className="bg-primary-blue-300">
            
            <div>
                <Slideshow images={project.slides} />
            </div>

            <div className="px-16 py-24 flex flex-col bg-primary-blue-900/90">

                <div className="flex flex-col gap-8">

                    {/* <Link to="/projects" className="hover:underline">Return to Projects</Link> */}

                    <h4 className="text-5xl font-bold">{project.title}</h4>

                    <div className="pl-2 border-l-3 border-white w-3/4">
                        <div className="font-light text-xl">{project.subtitle}</div>
                        <div className="font-light text-xl">{project.location} | {makeDateString.month((project.date))}</div>
                    </div>

                    <div className="font-light leading-relaxed flex flex-col lg:flex-row justify-between items-start">
                        
                        <div className="max-w-3/4 flex flex-col gap-y-4">
                            <div className="font-bold text-lg">{project.summary}</div>
                            {project.content.map((item, index) => {
                                return <div key={`bullet_${index}`}>{item}</div>
                            })}
                        </div>

                    </div>

                    <div className="flex flex-col gap-12 max-w-1/2">
                        
                        <div className="flex flex-col gap-y-1">
                            <div className="border-b font-bold max-w-min">Brands</div>

                            {projectBrands.map((item) => {
                                return (
                                    <a
                                        key={`${item.key}_brand_listing`}
                                        href={item.path}
                                        target="_blank"
                                        rel="noopener referrer"
                                        className="page-link"
                                    >{item.name}</a>
                                )
                            })}
                        </div>

                        <div className="flex flex-col gap-y-1">
                            <div className="border-b font-bold max-w-min">Services</div>
                            {project.tags.slice(1).map((item) => {
                                
                                console.log(item)
                                return (
                                    // TODO: style this sometime to be like a link
                                    <Link 
                                        key={`${item.path}_service_link`} 
                                        to={`/services/${item.category.path}/${item.path}`}
                                        className="page-link"
                                    >{item.display}</Link>
                                )
                            })}
                        </div>

                    </div>

                </div>

            </div>

            <div>
                <Leads />
            </div>

        </div>
    )
}